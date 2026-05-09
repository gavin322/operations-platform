import openpyxl
from collections import Counter
import re
import os

data_dir = r'D:\Program Files\IdeaProject\shopee-operations\data'
files = [
    '商品销量榜_1-200.xlsx',
    '商品销量榜_201-400.xlsx',
    '商品销量榜_401-600.xlsx',
    '商品销量榜_601-800.xlsx',
    '商品销量榜_801-1000.xlsx'
]

all_titles = []

print("正在读取 1000 条标题数据...")
for f in files:
    path = os.path.join(data_dir, f)
    if os.path.exists(path):
        wb = openpyxl.load_workbook(path, data_only=True)
        ws = wb.active
        rows = list(ws.iter_rows(values_only=True))
        title_col = 1
        for row in rows[1:]:
            if row[title_col]:
                all_titles.append(str(row[title_col]).strip())

print(f"共读取 {len(all_titles)} 条标题\n")

# 停用词
stopwords = {
    'for', 'with', 'and', 'the', 'a', 'an', 'in', 'on', 'at', 'to', 'of',
    'is', 'are', 'be', 'by', 'or', 'from', 'your', 'its', 'of', 'all',
    'that', 'this', 'but', 'have', 'has', 'had', 'as', 'it', 'up', 'down',
    'out', 'if', 'than', 'so', 'yet', 'both', 'into', 'each', 'such'
}

# 提取所有单词
word_count = Counter()
for title in all_titles:
    words = re.findall(r'[A-Za-z]+', title)
    for w in words:
        w_lower = w.lower()
        if len(w_lower) > 2 and w_lower not in stopwords:
            word_count[w_lower] += 1

# 分类词库
product_words = ['cream', 'serum', 'oil', 'balm', 'gel', 'mask', 'set', 'kit',
                 'tint', 'spray', 'lotion', 'treatment', 'stick', 'cleanser',
                 'patch', 'lipstick', 'toner', 'essence', 'mousse', 'glo']

benefit_words = ['hydrating', 'moisturizing', 'brightening', 'whitening', 'glow',
                 'repair', 'soothing', 'firming', 'pore', 'collagen', 'anti-aging',
                 'lifting', 'exfoliating', 'cleanse', 'protect', 'nourishing']

attribute_words = ['natural', 'waterproof', 'long', 'lasting', 'free', 'korean',
                   'soft', 'gentle', 'daily', 'organic', 'vitamin', 'sensitive']

audience_words = ['women', 'men', 'kids', 'unisex', 'adults', 'teens', 'babies']

# 统计各分类词频
product_freq = {w: word_count.get(w, 0) for w in product_words if word_count.get(w, 0) > 0}
benefit_freq = {w: word_count.get(w, 0) for w in benefit_words if word_count.get(w, 0) > 0}
attribute_freq = {w: word_count.get(w, 0) for w in attribute_words if word_count.get(w, 0) > 0}
audience_freq = {w: word_count.get(w, 0) for w in audience_words if word_count.get(w, 0) > 0}

# Top 通用词
top_words = word_count.most_common(50)

print("=== 产品词统计 ===")
for w, c in sorted(product_freq.items(), key=lambda x: -x[1]):
    print(f"  {w}: {c}")

print("\n=== 功效词统计 ===")
for w, c in sorted(benefit_freq.items(), key=lambda x: -x[1]):
    print(f"  {w}: {c}")

print("\n=== 属性词统计 ===")
for w, c in sorted(attribute_freq.items(), key=lambda x: -x[1]):
    print(f"  {w}: {c}")

print("\n=== 人群词统计 ===")
for w, c in sorted(audience_freq.items(), key=lambda x: -x[1]):
    print(f"  {w}: {c}")

print("\n=== Top 50 通用词 ===")
for i, (w, c) in enumerate(top_words, 1):
    print(f"{i:2}. {w}: {c}")

# 生成 JSON 文件
output_dir = r'D:\Program Files\IdeaProject\shopee-operations\准备清单\通用版'
os.makedirs(output_dir, exist_ok=True)

import json

# 产品词库
product_data = {"version": "1.0", "words": [{"word": w, "frequency": c} for w, c in sorted(product_freq.items(), key=lambda x: -x[1])]}
with open(os.path.join(output_dir, 'product_words.json'), 'w', encoding='utf-8') as f:
    json.dump(product_data, f, ensure_ascii=False, indent=2)

# 功效词库
benefit_data = {"version": "1.0", "words": [{"word": w, "frequency": c} for w, c in sorted(benefit_freq.items(), key=lambda x: -x[1])]}
with open(os.path.join(output_dir, 'benefit_words.json'), 'w', encoding='utf-8') as f:
    json.dump(benefit_data, f, ensure_ascii=False, indent=2)

# 属性词库
attribute_data = {"version": "1.0", "words": [{"word": w, "frequency": c} for w, c in sorted(attribute_freq.items(), key=lambda x: -x[1])]}
with open(os.path.join(output_dir, 'attribute_words.json'), 'w', encoding='utf-8') as f:
    json.dump(attribute_data, f, ensure_ascii=False, indent=2)

# 人群词库
audience_data = {"version": "1.0", "words": [{"word": w, "frequency": c} for w, c in sorted(audience_freq.items(), key=lambda x: -x[1])]}
with open(os.path.join(output_dir, 'audience_words.json'), 'w', encoding='utf-8') as f:
    json.dump(audience_data, f, ensure_ascii=False, indent=2)

# 禁词库
forbidden_data = {
    "version": "1.0",
    "absolute_words": ["best", "better", "top", "#1", "number one", "perfect",
                       "highest", "lowest", "first", "ultimate", "100%",
                       "guaranteed", "premium quality", "superior"],
    "marketing_words": ["discount", "sale", "promo", "free shipping", "free gift",
                        "deal", "limited offer", "flash sale"],
    "stock_info": ["in stock", "only x pieces", "limited stock", "last one"],
    "medical_claims": ["cure", "treat", "heal", "medicine", "therapeutic", "remedy"]
}
with open(os.path.join(output_dir, 'forbidden_words.json'), 'w', encoding='utf-8') as f:
    json.dump(forbidden_data, f, ensure_ascii=False, indent=2)

# 规则库
rules_data = {
    "version": "1.0",
    "length": {"min": 40, "max": 150, "recommended": "60-80"},
    "capitalization": "title_case",
    "separator": ["|", "-", ","],
    "max_repeated_words": 1
}
with open(os.path.join(output_dir, 'rules.json'), 'w', encoding='utf-8') as f:
    json.dump(rules_data, f, ensure_ascii=False, indent=2)

print(f"\n=== 数据文件已保存到：{output_dir} ===")
