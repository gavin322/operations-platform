# TikTok Shop 标题采集器

使用 Playwright 自动采集 TikTok Shop 商品标题，用于分析标题 SEO 模式。

## 快速开始

### 1. 安装依赖

```bash
pip install -r requirements.txt
playwright install chromium
```

### 2. 首次运行

```bash
python scraper.py
```

首次运行会：
1. 打开浏览器
2. 让你手动登录 TikTok Shop
3. 保存登录态
4. 开始采集数据

### 3. 后续运行

直接使用已保存的 Cookie，自动开始采集。

## 配置

编辑 `config.py`：

```python
# 添加/修改类目和关键词
CATEGORIES = {
    "你的类目": {
        "keywords": ["关键词 1", "关键词 2"],
    }
}

# 调整采集量
CONFIG = {
    "pages_to_scrape": 5,           # 每个关键词爬取页数
    "max_titles_per_category": 100  # 每个类目最多采集数
}
```

## 输出

数据保存位置：
- `data/titles_YYYYMMDD_HHMMSS.csv` - 详细数据
- `../../docs/titles_raw_YYYYMMDD.csv` - 同步到 docs 目录

## 注意事项

1. **登录态**：首次需要手动登录，之后自动使用 Cookie
2. **采集速度**：模拟真人操作，有随机延迟，不要太快
3. **中断恢复**：按 Ctrl+C 会保存已有数据
4. **反爬规避**：使用真实浏览器，可见窗口

## 依赖说明

- **Playwright**: 浏览器自动化库
- **Pandas**: 数据导出
