# 商品标题 SEO 优化 - Coze 工作流设计方案

**负责人**: 二十二  
**需求 ID**: NO.011  
**优先级**: P1  
**成功标准**: 符合 TK 推荐算法，提升自然流量

---

## 一、功能概述

### 1.1 目标
结合蓝海关键词，按类目生成 10 个优化版标题，符合 TikTok Shop 推荐算法。

### 1.2 输入输出
| 类型 | 内容 |
|------|------|
| **输入** | 商品名称、商品类目、目标市场（可选） |
| **输出** | 10 个优化标题 + 每个标题的 SEO 评分 |

---

## 二、Coze 工作流节点设计

### 2.1 整体流程

```
┌───────────┐    ┌─────────────┐    ┌───────────┐    ┌──────────┐    ┌──────────┐    ┌─────────┐
│  输入节点  │ →  │  关键词匹配  │ →  │ 模板调用   │ →  │ 标题生成  │ →  │ SEO 评分  │ →  │ 输出节点 │
└───────────┘    └─────────────┘    └───────────┘    └──────────┘    └──────────┘    └─────────┘
   Start           Code/Database      LLM/Prompt        LLM           Code          End
```

### 2.2 节点详细配置

| 步骤 | 节点类型 | 功能说明 |
|------|---------|---------|
| **1. 输入节点** | Start | 接收：商品名称、类目、目标市场（可选） |
| **2. 关键词匹配** | Code/Database | 从关键词库中匹配该类目下的蓝海关键词 |
| **3. 标题模板调用** | LLM/Prompt | 根据类目选择对应的标题生成模板 |
| **4. 标题生成** | LLM | 用 Prompt 生成 10 个不同风格的标题 |
| **5. SEO 评分** | Code | 对每个标题打分（关键词密度、长度、可读性） |
| **6. 输出节点** | End | 返回 10 个标题 + SEO 评分 |

---

## 三、Prompt 模板设计

### 3.1 主 Prompt（标题生成）

```
你是一个 TikTok Shop SEO 专家。请根据以下信息生成 10 个优化标题：

商品信息：
- 商品名称：{{product_name}}
- 商品类目：{{category}}
- 目标市场：{{target_market | default('US')}}

蓝海关键词池：
{{keywords}}

生成要求：
1. 每个标题必须包含至少 2 个蓝海关键词
2. 标题长度控制在 60-80 字符（英文）/ 30-40 字（中文）
3. 重要关键词放在标题前 30 字符内
4. 10 个标题要有明显差异（不同关键词组合、不同结构）
5. 符合 TikTok Shop 标题规范，不包含违禁词

输出格式（JSON）：
{
  "titles": [
    {"rank": 1, "title": "标题内容", "seo_score": 95, "keywords_used": ["关键词 1", "关键词 2"]},
    {"rank": 2, "title": "标题内容", "seo_score": 92, "keywords_used": ["关键词 3", "关键词 4"]},
    ...
  ]
}
```

### 3.2 分类目 Prompt 模板

#### 手机配件类
```
【手机配件类标题结构】
[核心功能] + [兼容型号] + [关键词特性] + [卖点补充]

示例：
- "USB-C Fast Charging Cable 6ft Braided, MagSafe Compatible, 3A Quick Charge"
- "Wireless Charging Case for iPhone 15 Pro, Shockproof Clear, MagSafe Support"
```

#### 服装类
```
【服装类标题结构】
[材质/风格] + [适用人群] + [关键词特性] + [尺码/颜色]

示例：
- "Men's Running Shoes Breathable Mesh, Lightweight Sports Sneakers, Size 10-13"
- "Women's Yoga Pants High Waist, Tummy Control, Squat Proof, Black L"
```

#### 美妆类
```
【美妆类标题结构】
[功效] + [成分] + [适用肤质] + [规格]

示例：
- "Vitamin C Serum for Face 30ml, Hyaluronic Acid, Brightening, All Skin Types"
- "Matte Liquid Lipstick Long Lasting, Waterproof, Nude Pink, 3.5g"
```

#### 3C 数码类
```
【3C 数码类标题结构】
[核心功能] + [兼容性] + [技术参数] + [配件说明]

示例：
- "Bluetooth 5.3 Wireless Earbuds, 40H Playtime, USB-C Charging, IPX7 Waterproof"
- "Portable SSD 1TB External Drive, USB 3.2 Gen2, 1050MB/s, for PC/Mac"
```

---

## 四、蓝海关键词库结构

### 4.1 关键词库格式（JSON）

```json
{
  "手机配件": {
    "primary_keywords": [
      "USB-C charging cable",
      "wireless charging case",
      "MagSafe compatible",
      "fast charging adapter",
      "car phone holder"
    ],
    "long_tail_keywords": [
      "USB-C fast charging cable 6ft braided",
      "wireless charging case for iphone 15 pro max",
      "magsafe car phone holder dashboard mount",
      "3a fast charging adapter usb-c to usb-c"
    ],
    "feature_keywords": [
      "shockproof",
      "clear transparent",
      "braided nylon",
      "45W power delivery"
    ]
  },
  "服装": {
    "primary_keywords": [
      "men's running shoes",
      "women's yoga pants",
      "breathable sports wear"
    ],
    "long_tail_keywords": [
      "men's running shoes lightweight mesh size 10-13",
      "women's yoga pants high waist tummy control",
      "breathable sports wear gym workout set"
    ],
    "feature_keywords": [
      "squat proof",
      "tummy control",
      "moisture wicking",
      "plus size available"
    ]
  },
  "美妆": {
    "primary_keywords": [
      "vitamin c serum",
      "hyaluronic acid moisturizer",
      "matte liquid lipstick"
    ],
    "long_tail_keywords": [
      "vitamin c serum for face brightening 30ml",
      "hyaluronic acid moisturizer all skin types",
      "matte liquid lipstick long lasting waterproof"
    ],
    "feature_keywords": [
      "cruelty free",
      "vegan formula",
      "dermatologist tested",
      "paraben free"
    ]
  },
  "3C 数码": {
    "primary_keywords": [
      "bluetooth wireless earbuds",
      "portable ssd external drive",
      "usb-c hub multiport adapter"
    ],
    "long_tail_keywords": [
      "bluetooth 5.3 wireless earbuds 40h playtime",
      "portable ssd 1tb external drive usb 3.2",
      "usb-c hub multiport adapter hdmi sd card"
    ],
    "feature_keywords": [
      "ipx7 waterproof",
      "plug and play",
      "aluminum alloy",
      "4k hdmi output"
    ]
  }
}
```

### 4.2 关键词收集渠道

| 渠道 | 方法 | 频率 |
|------|------|------|
| TikTok Shop 搜索下拉框 | 输入关键词看推荐 | 每周 |
| 竞品标题分析 | 爬取 Top 100 商品标题 | 每两周 |
| Google Trends | 搜索量趋势 | 每月 |
| 用户评论 | 提取高频关键词 | 每周 |

---

## 五、SEO 评分规则

### 5.1 评分维度

| 维度 | 权重 | 评分标准 |
|------|------|---------|
| **关键词覆盖度** | 40% | 包含蓝海关键词数量（2 个=满分） |
| **标题长度** | 20% | 60-80 字符=满分，每超出 5 字符扣 5 分 |
| **关键词位置** | 15% | 核心关键词在前 30 字符=满分 |
| **可读性** | 15% | 无重复单词、通顺自然=满分 |
| **违禁词检查** | 10% | 无违禁词=满分，有则直接 0 分 |

### 5.2 评分算法（Python）

```python
def calculate_seo_score(title, keywords, category):
    score = 0
    
    # 1. 关键词覆盖度 (40 分)
    matched_keywords = sum(1 for kw in keywords if kw.lower() in title.lower())
    score += min(40, matched_keywords * 20)
    
    # 2. 标题长度 (20 分)
    char_count = len(title)
    if 60 <= char_count <= 80:
        score += 20
    elif 50 <= char_count < 60 or 80 < char_count <= 90:
        score += 15
    elif 40 <= char_count < 50 or 90 < char_count <= 100:
        score += 10
    else:
        score += 5
    
    # 3. 关键词位置 (15 分)
    first_30_chars = title[:30].lower()
    if any(kw.lower() in first_30_chars for kw in keywords[:3]):
        score += 15
    elif any(kw.lower() in first_30_chars for kw in keywords):
        score += 10
    
    # 4. 可读性 (15 分)
    word_count = len(title.split())
    if 8 <= word_count <= 15:
        score += 15
    elif 6 <= word_count < 8 or 15 < word_count <= 18:
        score += 10
    else:
        score += 5
    
    # 5. 违禁词检查 (10 分)
    forbidden_words = ["best", "free", "guaranteed", "100%", "cheap"]
    if not any(word in title.lower() for word in forbidden_words):
        score += 10
    
    return score
```

### 5.3 违禁词列表

```
free, best, guaranteed, 100%, cheap, discount, sale, limited offer, 
miracle, cure, guaranteed results, money back, #1, top rated
```

---

## 六、迭代计划

### 6.1 第一阶段（MVP）
- [ ] 完成 2 个类目（手机配件、服装）
- [ ] 配置基础 Prompt
- [ ] 实现 10 个标题输出

### 6.2 第二阶段
- [ ] 扩展至 4 个类目（增加美妆、3C 数码）
- [ ] 接入 SEO 评分功能
- [ ] 添加违禁词过滤

### 6.3 第三阶段
- [ ] 对接楠邮的蓝海关键词 API
- [ ] 增加用户反馈机制（标记有用/无用）
- [ ] 基于反馈自动优化 Prompt

---

## 七、与楠邮的接口对接

### 7.1 当前状态
- 楠邮负责：NO.004 蓝海关键词推荐
- 暂时方案：本地维护关键词库（本文档 4.1 节）

### 7.2 未来对接方式

```
你的工作流                    楠邮的工作流
    ↓                            ↓
[关键词匹配节点]    →  [API 调用]  →  [返回蓝海关键词列表]
    ↓                            ↓
[继续标题生成]                  [结束]
```

### 7.3 接口定义（建议）

```json
// 请求
{
  "category": "手机配件",
  "limit": 20,
  "market": "US"
}

// 响应
{
  "keywords": [
    {"keyword": "USB-C charging cable", "search_volume": 5000, "competition": "low"},
    {"keyword": "wireless charging case", "search_volume": 3200, "competition": "low"}
  ]
}
```

---

## 八、测试用例

### 8.1 测试数据

| 商品名称 | 类目 | 预期输出 |
|---------|------|---------|
| iPhone 15 Pro 手机壳 | 手机配件 | 10 个含 MagSafe、shockproof 等关键词的标题 |
| 男士跑步鞋 | 服装 | 10 个含 breathable、lightweight 等关键词的标题 |
| 维生素 C 精华液 | 美妆 | 10 个含 brightening、hyaluronic acid 等关键词的标题 |

### 8.2 验收标准
- [ ] 每个标题至少包含 2 个蓝海关键词
- [ ] 标题长度在 60-80 字符范围内
- [ ] SEO 评分≥80 分的标题占 80% 以上
- [ ] 10 个标题无明显重复

---

**文档版本**: v1.0  
**最后更新**: 2026-05-07  
**下次更新**: 完成 MVP 后
