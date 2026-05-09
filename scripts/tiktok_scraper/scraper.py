import asyncio
import json
import os
import time
import random
from datetime import datetime
from pathlib import Path
from playwright.async_api import async_playwright
import pandas as pd
from config import CATEGORIES, CONFIG, COOKIES_FILE, OUTPUT_DIR, CHROME_USER_DATA_DIR, USE_CHROME_DEBUG_PORT, CHROME_DEBUG_PORT


class TikTokShopScraper:
    def __init__(self):
        self.browser = None
        self.context = None
        self.page = None
        self.results = []

    async def start(self):
        """启动浏览器（使用已登录的 Chrome）"""
        playwright = await async_playwright().start()

        if USE_CHROME_DEBUG_PORT:
            # 连接已运行的 Chrome 调试端口
            print(f"[INFO] 连接到 Chrome 调试端口 {CHROME_DEBUG_PORT}...")
            print(f"[INFO] 请先运行：chrome.exe --remote-debugging-port={CHROME_DEBUG_PORT}")
            self.context = await playwright.chromium.connect_over_cdp(
                f"http://localhost:{CHROME_DEBUG_PORT}"
            )
            # 获取第一个窗口
            if self.context.pages:
                self.page = self.context.pages[0]
            else:
                self.page = await self.context.new_page()
            print("[INFO] 已连接到 Chrome")
        else:
            # 使用 Chrome 用户数据目录
            print(f"[INFO] 使用 Chrome 用户数据：{CHROME_USER_DATA_DIR}")
            self.context = await playwright.chromium.launch_persistent_context(
                channel="chrome",  # 使用 Chrome 而不是 Chromium
                user_data_dir=CHROME_USER_DATA_DIR,
                headless=False,
                viewport={"width": 1920, "height": 1080},
                args=["--disable-blink-features=AutomationControlled", "--no-sandbox"]
            )
            await self.context.add_init_script("""
                Object.defineProperty(navigator, 'webdriver', {get: () => undefined});
            """)
            self.page = await self.context.new_page()
            print("[INFO] 浏览器已启动（使用你的 Chrome 配置）")

    async def load_cookies(self):
        """加载已有 Cookie"""
        if os.path.exists(COOKIES_FILE):
            with open(COOKIES_FILE, 'r', encoding='utf-8') as f:
                cookies = json.load(f)
            await self.context.add_cookies(cookies)
            print("[INFO] Cookie 已加载")
            return True
        return False

    async def save_cookies(self):
        """保存 Cookie"""
        os.makedirs(os.path.dirname(COOKIES_FILE), exist_ok=True)
        cookies = await self.context.cookies()
        with open(COOKIES_FILE, 'w', encoding='utf-8') as f:
            json.dump(cookies, f, indent=2, ensure_ascii=False)
        print("[INFO] Cookie 已保存")

    async def check_login_status(self):
        """检查登录状态"""
        await self.page.goto("https://www.tiktok.com/shop", wait_until="domcontentloaded")
        await self.page.wait_for_timeout(5000)

        # 检查是否有登录标识（用户头像或购物车）
        is_logged_in = await self.page.query_selector('[data-e2e="user-avatar"], [data-e2e="cart-icon"]')
        return is_logged_in is not None

    async def wait_for_user_login(self):
        """等待用户手动登录（非阻塞方式）"""
        print("[INFO] 请在浏览器中登录 TikTok Shop")
        print("[INFO] 登录完成后，脚本将自动继续...")

        # 轮询检查登录状态，最多等待 5 分钟
        for i in range(60):  # 60 次 * 5 秒 = 5 分钟
            if await self.check_login_status():
                print("[INFO] 登录成功！开始采集...")
                await self.save_cookies()
                return True
            await asyncio.sleep(5)

        print("[WARN] 等待超时，请手动登录")
        return False

    async def scrape_category(self, category_name, keywords):
        """采集单个类目"""
        print(f"\n{'='*50}")
        print(f"[INFO] 开始采集类目：{category_name}")
        print(f"{'='*50}")

        titles_set = set()  # 去重

        for keyword in keywords:
            if len(titles_set) >= CONFIG["max_titles_per_category"]:
                print(f"[INFO] 已达到类目上限 {CONFIG['max_titles_per_category']}，跳过剩余关键词")
                break

            url = f"https://www.tiktok.com/shop/search?q={keyword.replace(' ', '%20')}"
            print(f"\n[INFO] 采集关键词：{keyword}")

            await self.page.goto(url, wait_until="domcontentloaded")
            await self.page.wait_for_timeout(random.uniform(4, 7))

            # 采集多页
            for page_num in range(CONFIG["pages_to_scrape"]):
                titles = await self.extract_titles()

                for title in titles:
                    if title and title not in titles_set:
                        titles_set.add(title)
                        self.results.append({
                            "类目": category_name,
                            "关键词": keyword,
                            "标题": title,
                            "采集时间": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                        })

                print(f"    [进度] 第{page_num + 1}页，已采集 {len(titles_set)} 个唯一标题")

                if len(titles_set) >= CONFIG["max_titles_per_category"]:
                    break

                # 翻页
                if page_num < CONFIG["pages_to_scrape"] - 1:
                    try:
                        await self.page.click('[data-e2e="next-button"]')
                        await self.page.wait_for_timeout(random.uniform(4, 7))
                    except Exception as e:
                        print(f"    [INFO] 无法翻页：{e}，可能已到达最后一页")
                        break

        print(f"\n[INFO] {category_name} 类目共采集 {len(titles_set)} 个唯一标题")
        return len(titles_set)

    async def extract_titles(self):
        """提取页面标题"""
        titles = []

        try:
            # 等待商品列表加载
            await self.page.wait_for_selector('[data-e2e="product-item"]', timeout=5000)

            # 提取所有标题
            title_elements = await self.page.query_all('[data-e2e="product-title"]')

            for el in title_elements:
                try:
                    title = await el.inner_text()
                    if title and len(title.strip()) > 5:
                        titles.append(title.strip())
                except:
                    pass
        except Exception as e:
            print(f"    [ERROR] 提取标题失败：{e}")

        return titles

    async def save_data(self):
        """保存数据到 CSV"""
        os.makedirs(OUTPUT_DIR, exist_ok=True)
        filename = f"{OUTPUT_DIR}/titles_{datetime.now().strftime('%Y%m%d_%H%M%S')}.csv"

        if self.results:
            df = pd.DataFrame(self.results)
            df.to_csv(filename, index=False, encoding='utf-8-sig')
            print(f"\n[INFO] 数据已保存：{filename}")
            print(f"[INFO] 共 {len(df)} 条记录")

            # 也保存到 docs 目录方便查看
            docs_filename = f"../../docs/titles_raw_{datetime.now().strftime('%Y%m%d')}.csv"
            df.to_csv(docs_filename, index=False, encoding='utf-8-sig')
            print(f"[INFO] 已同步到：{docs_filename}")
        else:
            print("[INFO] 没有数据可保存")

    async def close(self):
        """关闭浏览器"""
        if self.context:
            await self.context.close()
            print("[INFO] 浏览器已关闭")


async def main():
    scraper = TikTokShopScraper()

    try:
        await scraper.start()

        # 检查登录状态
        if not await scraper.check_login_status():
            await scraper.wait_for_user_login()

        # 采集所有类目
        total_collected = 0
        for category, config in CATEGORIES.items():
            count = await scraper.scrape_category(category, config["keywords"])
            total_collected += count

            # 类目之间等待更长时间
            print(f"\n[INFO] 等待 {random.uniform(10, 20):.1f} 秒后继续下一个类目...")
            await asyncio.sleep(random.uniform(10, 20))

        print(f"\n{'='*50}")
        print(f"[INFO] 采集完成！共收集 {total_collected} 个标题")
        print(f"{'='*50}")

        # 保存数据
        await scraper.save_data()

    except KeyboardInterrupt:
        print("\n[WARN] 用户中断采集")
        await scraper.save_data()
    except Exception as e:
        print(f"\n[ERROR] 发生错误：{e}")
        await scraper.save_data()
    finally:
        await scraper.close()


if __name__ == "__main__":
    asyncio.run(main())
