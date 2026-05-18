# TikTok Shop 标题数据采集脚本

## 一、环境准备

### 1. 安装依赖

```bash
pip install playwright pandas
playwright install chromium
```

### 2. 准备登录态

**方式一：使用已有 Cookie（推荐）**
1. 浏览器登录 TikTok Shop
2. 导出 Cookie 为 JSON 文件
3. 脚本加载 Cookie 自动登录

**方式二：手动扫码登录（首次）**
- 脚本启动后弹出浏览器，手动扫码登录
- 保存登录态到文件，下次自动使用

---

## 二、完整爬虫代码

### 文件结构
```
tiktok_scraper/
├── scraper.py          # 主爬虫脚本
├── config.py           # 配置文件
├── cookies/            # Cookie 存储目录
│   └── tiktok_session.json
├── data/               # 输出数据目录
│   └── titles_20260508.csv
└── requirements.txt
```

---

### config.py

```python
# 类目配置
CATEGORIES = {
    "手机配件": {
        "keywords": ["phone case", "charging cable", "wireless charger", "phone holder"],
        "url_template": "https://www.tiktok.com/shop/search?q={keyword}&sort_by=sales"
    },
    "服装": {
        "keywords": ["men running shoes", "yoga pants", "sports wear", "casual shirt"],
        "url_template": "https://www.tiktok.com/shop/search?q={keyword}&sort_by=sales"
    },
    "美妆": {
        "keywords": ["vitamin c serum", "moisturizer", "lipstick", "sunscreen"],
        "url_template": "https://www.tiktok.com/shop/search?q={keyword}&sort_by=sales"
    },
    "3C 数码": {
        "keywords": ["wireless earbuds", "portable ssd", "usb-c hub", "bluetooth speaker"],
        "url_template": "https://www.tiktok.com/shop/search?q={keyword}&sort_by=sales"
    }
}

# 采集配置
CONFIG = {
    "pages_to_scrape": 5,           # 每个关键词爬取多少页
    "items_per_page": 20,           # 每页商品数量
    "delay_between_requests": 2,    # 请求间隔秒数（模拟真人）
    "max_titles_per_category": 100  # 每个类目最多采集多少标题
}

# 文件路径
COOKIES_FILE = "cookies/tiktok_session.json"
OUTPUT_DIR = "data"
```

---

### scraper.py

```python
import asyncio
import json
import os
import time
import random
from datetime import datetime
from pathlib import Path
from playwright.async_api import async_playwright
import pandas as pd
from config import CATEGORIES, CONFIG, COOKIES_FILE, OUTPUT_DIR


class TikTokShopScraper:
    def __init__(self):
        self.browser = None
        self.context = None
        self.page = None
        self.results = []
        
    async def start(self):
        """启动浏览器"""
        playwright = await async_playwright().start()
        
        # 使用真实浏览器配置
        self.browser = await playwright.chromium.launch_persistent_context(
            user_data_dir="browser_data",  # 保存登录态
            headless=False,  # 显示浏览器窗口，便于观察
            viewport={"width": 1920, "height": 1080},
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        )
        
        self.page = self.browser.new_page()
        print("浏览器已启动")
        
    async def load_cookies(self):
        """加载已有 Cookie"""
        if os.path.exists(COOKIES_FILE):
            with open(COOKIES_FILE, 'r') as f:
                cookies = json.load(f)
            await self.context.add_cookies(cookies)
            print("Cookie 已加载")
            return True
        return False
    
    async def save_cookies(self):
        """保存 Cookie"""
        os.makedirs(os.path.dirname(COOKIES_FILE), exist_ok=True)
        cookies = self.context.cookies()
        with open(COOKIES_FILE, 'w') as f:
            json.dump(cookies, f, indent=2)
        print("Cookie 已保存")
    
    async def manual_login(self):
        """手动登录（如果 Cookie 无效）"""
        print("请访问 TikTok Shop 并手动登录...")
        await self.page.goto("https://www.tiktok.com/shop")
        await self.page.wait_for_timeout(10000)  # 给用户登录时间
        
        # 等待用户完成登录
        input("登录完成后请按 Enter 继续...")
        await self.save_cookies()
    
    async def check_login_status(self):
        """检查登录状态"""
        await self.page.goto("https://www.tiktok.com/shop")
        await self.page.wait_for_timeout(3000)
        
        # 检查是否有登录标识
        is_logged_in = await self.page.query_selector('[data-e2e="user-avatar"]')
        return is_logged_in is not None
    
    async def scrape_category(self, category_name, keywords):
        """采集单个类目"""
        print(f"\n=== 开始采集类目：{category_name} ===")
        
        titles_set = set()  # 去重
        
        for keyword in keywords:
            if len(titles_set) >= CONFIG["max_titles_per_category"]:
                break
                
            url = f"https://www.tiktok.com/shop/search?q={keyword.replace(' ', '%20')}"
            print(f"  采集关键词：{keyword}")
            
            await self.page.goto(url)
            await self.page.wait_for_timeout(random.uniform(3, 5))
            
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
                
                print(f"    第{page_num + 1}页，已采集 {len(titles_set)} 个标题")
                
                if len(titles_set) >= CONFIG["max_titles_per_category"]:
                    break
                
                # 翻页
                if page_num < CONFIG["pages_to_scrape"] - 1:
                    try:
                        await self.page.click('[data-e2e="next-button"]')
                        await self.page.wait_for_timeout(random.uniform(4, 7))
                    except:
                        print("    无法翻页，可能已到达最后一页")
                        break
        
        print(f"  {category_name} 类目共采集 {len(titles_set)} 个唯一标题")
        return len(titles_set)
    
    async def extract_titles(self):
        """提取页面标题"""
        titles = []
        
        # 等待商品列表加载
        await self.page.wait_for_selector('[data-e2e="product-item"]', timeout=5000)
        
        # 提取所有标题
        title_elements = await self.page.query_all('[data-e2e="product-title"]')
        
        for el in title_elements:
            try:
                title = await el.inner_text()
                titles.append(title.strip())
            except:
                pass
        
        return titles
    
    async def save_data(self):
        """保存数据到 CSV"""
        os.makedirs(OUTPUT_DIR, exist_ok=True)
        filename = f"{OUTPUT_DIR}/titles_{datetime.now().strftime('%Y%m%d')}.csv"
        
        if self.results:
            df = pd.DataFrame(self.results)
            df.to_csv(filename, index=False, encoding='utf-8-sig')
            print(f"\n数据已保存：{filename}")
            print(f"共 {len(df)} 条记录")
        else:
            print("没有数据可保存")
    
    async def close(self):
        """关闭浏览器"""
        if self.browser:
            await self.browser.close()
            print("浏览器已关闭")


async def main():
    scraper = TikTokShopScraper()
    
    try:
        await scraper.start()
        
        # 检查登录状态
        if not await scraper.check_login_status():
            await scraper.manual_login()
        
        # 采集所有类目
        for category, config in CATEGORIES.items():
            await scraper.scrape_category(category, config["keywords"])
            
            # 类目之间等待更长时间
            await asyncio.sleep(random.uniform(10, 20))
        
        # 保存数据
        await scraper.save_data()
        
    except KeyboardInterrupt:
        print("\n用户中断采集")
        await scraper.save_data()
    finally:
        await scraper.close()


if __name__ == "__main__":
    asyncio.run(main())
```

---

### requirements.txt

```
playwright>=1.40.0
pandas>=2.0.0
```

---

## 三、运行方式

### 首次运行
```bash
# 安装依赖
pip install -r requirements.txt

# 安装浏览器
playwright install chromium

# 运行爬虫
python scraper.py
```

### 脚本会自动：
1. 启动浏览器
2. 如果没登录，手动扫码/账号登录
3. 按类目和关键词采集标题
4. 自动翻页
5. 去重保存
6. 导出 CSV

---

## 四、采集效果

| 配置 | 采集量 |
|------|-------|
| 4 个类目 | - |
| 每个类目 4-5 个关键词 | 20 个关键词 |
| 每个关键词 5 页 | 100 页 |
| 每页 20 个商品 | 约 2000 个标题 |

预计采集时间：30-40 分钟（模拟真人操作，有随机延迟）

---

## 五、后续处理

采集完成后，用 Excel 或 Python 进行：
1. 按长度分类（短/中/长标题）
2. 提取高频词（TF-IDF）
3. 分析结构模式（用正则表达式）
4. 建立标题模板库

---

## 六、注意事项

| 注意点 | 说明 |
|--------|------|
| 浏览器窗口 | `headless=False` 可以看到浏览器操作，更像真人 |
| 随机延迟 | 每次请求间隔 2-7 秒，避免被封 |
| 登录态保存 | 首次登录后，Cookie 会保存在 `cookies/` 目录 |
| 中断恢复 | 按 Ctrl+C 会保存已有数据，不会丢失 |

---

**需要我把这个脚本放到项目里吗？** 我可以：
1. 创建完整的文件结构
2. 放入你的仓库
3. 帮你测试运行

要我继续吗？
