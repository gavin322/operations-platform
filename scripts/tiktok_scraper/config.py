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

# Chrome 用户数据目录（使用你已登录的 Chrome 配置）
CHROME_USER_DATA_DIR = "C:/Users/jm024407/AppData/Local/Google/Chrome/User Data"

# 使用 Chrome 调试端口模式（推荐）
USE_CHROME_DEBUG_PORT = True
CHROME_DEBUG_PORT = 9222
