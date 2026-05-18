# 商品搜索

```cmd
curl 'https://www.fastmoss.com/api/goods/V2/search?page=1&pagesize=10&order=2,2&region=US&is_local=1&is_new=1&is_free_shipping=1&is_hot_sale=1&off_shelves=-1&l1_cid=14&is_cross_border=1&_time=1779068910&cnonce=87890777' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: zh-CN,zh;q=0.9' \
  -H 'cookie: NEXT_LOCALE=zh; refCode=TT123; fp_visid=dd2dc29a93cdeb08e7f34095c63d9ce2; userTimeZone=Asia%2FShanghai; _gcl_au=1.1.1998399972.1778826860; _ga=GA1.1.975928080.1778826860; Hm_lvt_6ada669245fc6950ae4a2c0a86931766=1778826860; HMACCOUNT=63CCEF78463805E7; TDC_itoken=833381603%3A1778826880; fd_tk=219cf99b6d055b4939e03f48ed46876b; region=US; Hm_lpvt_6ada669245fc6950ae4a2c0a86931766=1779026440; _clck=7pcnhe%5E2%5Eg65%5E0%5E2326; _ga_L5CVVC7GWT=GS2.1.s1779068715$o4$g1$t1779068906$j20$l0$h2022175277; _ga_GD8ST04HB5=GS2.1.s1779068715$o4$g1$t1779068906$j20$l0$h744959042; _ga_J8P3E5KDGJ=GS2.1.s1779068715$o4$g1$t1779068906$j20$l0$h614116577; _clsk=1rzw0ye%5E1779068906352%5E12%5E1%5Ewww.clarity.ms%2Feus-h%2Fcollect' \
  -H 'fm-sign: 93e26ba58019c8e0cb194ee593c0843b' \
  -H 'lang: ZH_CN' \
  -H 'priority: u=1, i' \
  -H 'referer: https://www.fastmoss.com/zh/e-commerce/search?region=US&page=1&is_local=1&is_new=1&is_free_shipping=1&is_hot_sale=1&off_shelves=-1&l1_cid=14&is_cross_border=1' \
  -H 'region: US' \
  -H 'sec-ch-ua: "Not?A_Brand";v="99", "Chromium";v="130"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "Windows"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-origin' \
  -H 'source: pc' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800'
```

## 请求参数

| 参数 | 示例值 | 说明 |
| --- | --- | --- |
| `page` | `1` | 页码。 |
| `pagesize` | `10` | 每页数量。 |
| `order` | `2,2` | 排序字段和排序方向。 |
| `region` | `US` | 国家/地区编码。 |
| `is_local` | `1` | 是否本土商品筛选。 |
| `is_new` | `1` | 是否新品筛选。 |
| `is_free_shipping` | `1` | 是否包邮筛选。 |
| `is_hot_sale` | `1` | 是否热销筛选。 |
| `off_shelves` | `-1` | 商品状态筛选，`-1` 通常表示全部。 |
| `l1_cid` | `14` | 一级类目 ID。 |
| `l2_cid` | 按筛选条件传入 | 二级类目 ID，商品搜索接口支持二级类目筛选；示例 curl 未传时表示不限制二级类目。 |
| `l3_cid` | 按筛选条件传入 | 三级类目 ID，商品搜索接口支持三级类目筛选；示例 curl 未传时表示不限制三级类目。 |
| `is_cross_border` | `1` | 是否跨境筛选。 |
| `_time` | `1779068910` | 请求时间戳，通常参与签名校验。 |
| `cnonce` | `87890777` | 客户端随机数，通常参与签名校验。 |



## 公共请求头

| Header | 示例值 | 说明 |
| --- | --- | --- |
| `fm-sign` | `93e26ba58019c8e0cb194ee593c0843b` | 接口签名，通常和 query 参数、`_time`、`cnonce` 等一起校验。 |
| `region` | `US` | Header 中的地区值，建议与 query 参数 `region` 保持一致。 |
| `lang` | `ZH_CN` | 语言。 |
| `source` | `pc` | 请求来源。 |
| `referer` | 页面 URL | 对应榜单页面地址，通常与接口筛选条件保持一致。 |
| `cookie` | 会话 Cookie | 包含会话、地区、风控和统计类 Cookie，不建议公开或提交到仓库。 |
## 字段映射

| Excel标题 | API标题 | 映射要处理的描述 |
| --- | --- | --- |
| 商品名称 | `title` | 直接取值。 |
| 商品状态 | `off_shelves` | 需要转换状态值，`0` 转为 `在售`，其他值按接口状态映射为下架/不可售。 |
| 店铺名称 | `shop_info.name` / `shop_name` | 优先取 `shop_info.name`，为空时可取 `shop_name`。 |
| 国家/地区 | `region` | 直接取国家/地区编码，如 `US`、`MY`。 |
| 商品分类 | `category_name` | API 为数组，导出 Excel 时可用 `-` 或 `/` 拼接。 |
| 售价 | `price` | 直接取展示价格，包含币种符号。 |
| 佣金比例 | `crate_show` / `crate` | 优先取 `crate_show`，为空时取 `crate`。 |
| 7天销量 | `day7_sold_count` | 直接取近 7 天销量数值。 |
| 7天销售额 | `day7_sale_amount` | 直接取近 7 天销售额数值。 |
| 总销量 | `sold_count` | 直接取累计销量数值。 |
| 总销售额 | `sale_amount` | 直接取累计销售额数值。 |
| 带货达人总数 | `relate_author_count` | 直接取带货达人总数。 |
| 达人出单率 | `author_order_rate_show` / `author_order_rate` | 优先取展示值，保留百分号。 |
| 带货视频总数 | `relate_video_count` | 直接取带货视频总数。 |
| 带货直播总数 | `relate_live_count` | 直接取带货直播总数。 |
| 商品图片 | `img` | 直接取图片 URL。 |
| FastMoss商品详情页地址 | `product_id` | 需拼接为 `https://www.fastmoss.com/zh/e-commerce/detail/{product_id}`。 |
| TikTok商品落地页地址 | `detail_url` | 直接取 TikTok 商品落地页地址。 |
| FastMoss店铺详情页地址 | `shop_info.seller_id` | 需拼接为 `https://www.fastmoss.com/zh/shop-marketing/detail/{seller_id}`。 |
| 预估商品上架时间 | `launch_time` | 直接取上架时间。 |

# 销量榜
·
```cmd
curl 'https://www.fastmoss.com/api/goods/saleRank?page=1&pagesize=10&order=1,2&region=US&date_type=2&date_value=2026-20&l1_cid=14&is_cross_border=1&l2_cid=849800&l3_cid=805648&_time=1779069465&cnonce=64368144' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: zh-CN,zh;q=0.9' \
  -H 'cookie: NEXT_LOCALE=zh; refCode=TT123; fp_visid=dd2dc29a93cdeb08e7f34095c63d9ce2; userTimeZone=Asia%2FShanghai; _gcl_au=1.1.1998399972.1778826860; _ga=GA1.1.975928080.1778826860; Hm_lvt_6ada669245fc6950ae4a2c0a86931766=1778826860; HMACCOUNT=63CCEF78463805E7; TDC_itoken=833381603%3A1778826880; fd_tk=219cf99b6d055b4939e03f48ed46876b; region=US; _clck=7pcnhe%5E2%5Eg65%5E0%5E2326; Hm_lpvt_6ada669245fc6950ae4a2c0a86931766=1779068983; _clsk=1rzw0ye%5E1779069463344%5E19%5E1%5Ewww.clarity.ms%2Feus-h%2Fcollect; _ga_L5CVVC7GWT=GS2.1.s1779068715$o4$g1$t1779069463$j9$l0$h2022175277; _ga_GD8ST04HB5=GS2.1.s1779068715$o4$g1$t1779069463$j9$l0$h744959042; _ga_J8P3E5KDGJ=GS2.1.s1779068715$o4$g1$t1779069463$j9$l0$h614116577' \
  -H 'fm-sign: e0a81c1fb707cff443c6dba33df129b6' \
  -H 'lang: ZH_CN' \
  -H 'priority: u=1, i' \
  -H 'referer: https://www.fastmoss.com/zh/e-commerce/saleslist?region=US&date_type=2&date_value=2026-20&page=1&l1_cid=14&is_cross_border=1&l2_cid=849800&l3_cid=805648' \
  -H 'region: US' \
  -H 'sec-ch-ua: "Not?A_Brand";v="99", "Chromium";v="130"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "Windows"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-origin' \
  -H 'source: pc' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800'
```

## 请求参数

| 参数 | 示例值 | 说明 |
| --- | --- | --- |
| `page` | `1` | 页码。 |
| `pagesize` | `10` | 每页数量。 |
| `order` | `1,2` | 排序字段和排序方向。 |
| `region` | `US` | 国家/地区编码。 |
| `date_type` | `2` | 时间维度类型。 |
| `date_value` | `2026-20` | 时间值，此示例表示 2026 年第 20 周。 |
| `l1_cid` | `14` | 一级类目 ID。 |
| `is_cross_border` | `1` | 是否跨境筛选。 |
| `l2_cid` | `849800` | 二级类目 ID。 |
| `l3_cid` | `805648` | 三级类目 ID。 |
| `_time` | `1779069465` | 请求时间戳，通常参与签名校验。 |
| `cnonce` | `64368144` | 客户端随机数，通常参与签名校验。 |


## TT销量榜字段映射

| Excel标题 | API标题 | 映射要处理的描述 |
| --- | --- | --- |
| 商品名称 | `title` | 直接取商品标题。 |
| 商品ID | `product_id` | 直接取商品 ID。 |
| 商品图片 | `cover` | 直接取商品图片 URL。 |
| 店铺名 | `shop_info.name` | 直接取店铺名称。 |
| 商品售价 | `real_price` | 直接取展示售价，包含币种符号和价格区间。 |
| 国家/地区 | `region` | 直接取国家/地区编码，如 `US`；如需中文名称可取 `region_name`。 |
| 商品分类 | `all_category_name` / `category_name` | 优先取 `all_category_name` 并用 `-` 拼接完整分类路径；为空时取 `category_name`。 |
| 佣金比例 | `commission_rate_show` / `commission_rate` | 优先取展示值，保留百分号；为空时取原始佣金比例。 |
| 销量 | `sold_count` | 直接取榜单周期内销量。 |
| 销量环比 | `sold_count_inc_rate_show` / `sold_count_inc_rate` | 优先取展示值，保留百分号。 |
| 总销量 | `total_sold_count` | 直接取累计销量数值。 |
| 总销售额 | `total_sale_amount` | 直接取累计销售额数值。 |
| 销售额 | `sale_amount` | 直接取榜单周期内销售额数值。 |
| 预估商品上架时间 | `launch_time` | 直接取上架时间。 |
| 店铺总销量 | `shop_info.sold_count` | 直接取店铺累计销量数值。 |
| FastMoss 商品详情页 | `product_id` | 需拼接为 `https://www.fastmoss.com/zh/e-commerce/detail/{product_id}`。 |
| TikTok 官网商品详情页 | `detail_url` | 直接取 TikTok 商品落地页地址。 |
| FastMoss 店铺详情页 | `shop_info.seller_id` | 需拼接为 `https://www.fastmoss.com/zh/shop-marketing/detail/{seller_id}`。 |
| 商品状态 | `off_shelves` | 需要转换状态值，`0` 转为 `在售`，其他值按接口状态映射为下架/不可售。 |


# 新品榜
```cmd
curl 'https://www.fastmoss.com/api/goods/newProduct?rank_type=11&page=1&order=1,2&pagesize=10&region=US&l1_cid=14&l2_cid=849032&l3_cid=601454&is_cross_border=1&_time=1779069519&cnonce=96174795' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: zh-CN,zh;q=0.9' \
  -H 'cookie: NEXT_LOCALE=zh; refCode=TT123; fp_visid=dd2dc29a93cdeb08e7f34095c63d9ce2; userTimeZone=Asia%2FShanghai; _gcl_au=1.1.1998399972.1778826860; _ga=GA1.1.975928080.1778826860; Hm_lvt_6ada669245fc6950ae4a2c0a86931766=1778826860; HMACCOUNT=63CCEF78463805E7; TDC_itoken=833381603%3A1778826880; fd_tk=219cf99b6d055b4939e03f48ed46876b; region=US; _clck=7pcnhe%5E2%5Eg65%5E0%5E2326; Hm_lpvt_6ada669245fc6950ae4a2c0a86931766=1779068983; _ga_L5CVVC7GWT=GS2.1.s1779068715$o4$g1$t1779069517$j55$l0$h2022175277; _ga_GD8ST04HB5=GS2.1.s1779068715$o4$g1$t1779069517$j55$l0$h744959042; _ga_J8P3E5KDGJ=GS2.1.s1779068715$o4$g1$t1779069517$j55$l0$h614116577; _clsk=1rzw0ye%5E1779069517641%5E22%5E1%5Ewww.clarity.ms%2Feus-h%2Fcollect' \
  -H 'fm-sign: a01581d48a5b277e2f1903071b988cb9' \
  -H 'lang: ZH_CN' \
  -H 'priority: u=1, i' \
  -H 'referer: https://www.fastmoss.com/zh/e-commerce/newProducts?region=US&page=1&l1_cid=14&l2_cid=849032&l3_cid=601454&is_cross_border=1' \
  -H 'region: US' \
  -H 'sec-ch-ua: "Not?A_Brand";v="99", "Chromium";v="130"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "Windows"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-origin' \
  -H 'source: pc' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800'
```

## 请求参数

| 参数 | 示例值 | 说明 |
| --- | --- | --- |
| `rank_type` | `11` | 榜单类型。 |
| `page` | `1` | 页码。 |
| `order` | `1,2` | 排序字段和排序方向。 |
| `pagesize` | `10` | 每页数量。 |
| `region` | `US` | 国家/地区编码。 |
| `l1_cid` | `14` | 一级类目 ID。 |
| `l2_cid` | `849032` | 二级类目 ID。 |
| `l3_cid` | `601454` | 三级类目 ID。 |
| `is_cross_border` | `1` | 是否跨境筛选。 |
| `_time` | `1779069519` | 请求时间戳，通常参与签名校验。 |
| `cnonce` | `96174795` | 客户端随机数，通常参与签名校验。 |


## 新品榜字段映射

| Excel标题 | API标题 | 映射要处理的描述 |
| --- | --- | --- |
| 排名 | 接口列表顺序 | API 单条数据未提供排名字段，按分页和列表顺序计算：`(page - 1) * pagesize + index + 1`。 |
| 商品名称 | `title` | 直接取商品标题。 |
| 商品封面 | `cover` / `img` | 优先取 `cover`，为空时取 `img`，作为商品封面 URL。 |
| 商品售价 | `real_price` / `price` | 优先取 `real_price`，为空时取 `price`，保留币种符号和价格区间。 |
| 国家/地区 | `region` | 直接取国家/地区编码，如 `US`、`MY`；如需中文名称可取 `region_name`。 |
| 所属店铺 | `shop_info.name` / `shop_name` | 优先取 `shop_info.name`，为空时取 `shop_name`。 |
| 店铺封面 | `shop_info.avatar` / `shop_info.avatar_oss` | 优先取完整 URL 的 `shop_info.avatar`；若只有 `avatar_oss`，需按图片域名补全。 |
| 店铺销量 | `shop_info.sold_count` | 直接取店铺累计销量数值。 |
| 商品分类 | `all_category_name` / `category_name` | 优先取 `all_category_name` 并按分类层级拼接；为空时取 `category_name`。 |
| 佣金比例 | `commission_rate_show` / `commission_rate` / `crate_show` / `crate` | 优先取展示值并保留百分号；为空时取原始佣金比例字段。 |
| 销量 | `sold_count` | 直接取新品榜周期内销量。 |
| 销量环比 | `sold_count_inc_rate_show` / `sold_count_inc_rate` | 优先取展示值，保留百分号；为空或无环比时导出 `-`。 |
| 销售额 | `sale_amount` | 直接取新品榜周期内销售额数值。 |
| 总销量 | `total_sold_count` | 直接取累计销量数值。 |
| 商品状态 | `off_shelves` | 需要转换状态值，`0` 转为 `在售`，其他值按接口状态映射为下架/不可售。 |
| 预估商品上架时间 | `launch_time` | 直接取上架时间。 |



# 热推榜
```bash
curl 'https://www.fastmoss.com/api/goods/popRank?page=1&pagesize=10&order=4,2&region=US&l1_cid=14&l2_cid=849800&l3_cid=805648&is_cross_border=1&_time=1779069568&cnonce=36685450' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: zh-CN,zh;q=0.9' \
  -H 'cookie: NEXT_LOCALE=zh; refCode=TT123; fp_visid=dd2dc29a93cdeb08e7f34095c63d9ce2; userTimeZone=Asia%2FShanghai; _gcl_au=1.1.1998399972.1778826860; _ga=GA1.1.975928080.1778826860; Hm_lvt_6ada669245fc6950ae4a2c0a86931766=1778826860; HMACCOUNT=63CCEF78463805E7; TDC_itoken=833381603%3A1778826880; fd_tk=219cf99b6d055b4939e03f48ed46876b; region=US; _clck=7pcnhe%5E2%5Eg65%5E0%5E2326; Hm_lpvt_6ada669245fc6950ae4a2c0a86931766=1779068983; _clsk=1rzw0ye%5E1779069566610%5E26%5E1%5Ewww.clarity.ms%2Feus-h%2Fcollect; _ga_L5CVVC7GWT=GS2.1.s1779068715$o4$g1$t1779069567$j5$l0$h2022175277; _ga_GD8ST04HB5=GS2.1.s1779068715$o4$g1$t1779069567$j5$l0$h744959042; _ga_J8P3E5KDGJ=GS2.1.s1779068715$o4$g1$t1779069567$j5$l0$h614116577' \
  -H 'fm-sign: 79153b3c0dffd820c26d7d0a86adc670' \
  -H 'lang: ZH_CN' \
  -H 'priority: u=1, i' \
  -H 'referer: https://www.fastmoss.com/zh/e-commerce/hotlist?region=US&page=1&l1_cid=14&l2_cid=849800&l3_cid=805648&is_cross_border=1' \
  -H 'region: US' \
  -H 'sec-ch-ua: "Not?A_Brand";v="99", "Chromium";v="130"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "Windows"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-origin' \
  -H 'source: pc' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800'
```

## 请求参数

| 参数 | 示例值 | 说明 |
| --- | --- | --- |
| `page` | `1` | 页码。 |
| `pagesize` | `10` | 每页数量。 |
| `order` | `4,2` | 排序字段和排序方向。 |
| `region` | `US` | 国家/地区编码。 |
| `l1_cid` | `14` | 一级类目 ID。 |
| `l2_cid` | `849800` | 二级类目 ID。 |
| `l3_cid` | `805648` | 三级类目 ID。 |
| `is_cross_border` | `1` | 是否跨境筛选。 |
| `_time` | `1779069568` | 请求时间戳，通常参与签名校验。 |
| `cnonce` | `36685450` | 客户端随机数，通常参与签名校验。 |


## TT热推榜字段映射

| Excel标题 | API标题 | 映射要处理的描述 |
| --- | --- | --- |
| 商品封面链接 | `cover` / `img` | 优先取 `cover`，为空时取 `img`，作为商品封面 URL。 |
| 商品名称 | `title` | 直接取商品标题。 |
| 售价 | `real_price` / `price` | 优先取 `real_price`，为空时取 `price`，保留币种符号和价格区间。 |
| 国家/地区 | `region` | 直接取国家/地区编码，如 `US`、`MY`；如需中文名称可取 `region_name`。 |
| 所属店铺名称 | `shop_info.name` / `shop_name` | 优先取 `shop_info.name`，为空时取 `shop_name`。 |
| 店铺总销量 | `shop_info.sold_count` | 直接取店铺累计销量数值。 |
| 商品分类 | `all_category_name` / `category_name` | 优先取 `all_category_name` 并按分类层级拼接；为空时取 `category_name`。 |
| 佣金比例 | `commission_rate_show` / `commission_rate` / `crate_show` / `crate` | 优先取展示值并保留百分号，字段名随接口版本可能为 `commission_rate` 或 `crate`。 |
| 总销量 | `total_sold_count` / `sold_count` | 优先取 `total_sold_count`；如果热推榜接口仅返回 `sold_count`，则按接口口径取该字段。 |
| 总销售额 | `total_sale_amount` / `sale_amount` | 优先取 `total_sale_amount`；如果热推榜接口仅返回 `sale_amount`，则按接口口径取该字段。 |
| 关联达人数 | `author_count` / `relate_author_count` | 取当前榜单周期关联达人数，字段名以接口返回为准。 |
| 关联达人总数 | `total_author_count` | 直接取累计关联达人总数。 |
| FastMoss商品详情页 | `product_id` | 需拼接为 `https://www.fastmoss.com/zh/e-commerce/detail/{product_id}`。 |
| TikTok官网商品详情页 | `detail_url` | 直接取 TikTok 商品落地页地址。 |
| FastMoss店铺详情页 | `shop_info.seller_id` | 需拼接为 `https://www.fastmoss.com/zh/shop-marketing/detail/{seller_id}`。 |
| 商品状态 | `off_shelves` | 需要转换状态值，`0` 转为 `在售`，其他值按接口状态映射为下架/不可售。 |
| 预估商品上架时间 | `launch_time` | 直接取上架时间。 |


# 视频商品榜
```bash
curl 'https://www.fastmoss.com/api/video/hotGoodsVideoGroupByProduct?page=1&pagesize=10&order=1,2&rank_type=7&region=US&l1_cid=14&l2_cid=849032&l3_cid=601480&_time=1779069628&cnonce=77330160' \
  -H 'accept: application/json, text/plain, */*' \
  -H 'accept-language: zh-CN,zh;q=0.9' \
  -H 'cookie: NEXT_LOCALE=zh; refCode=TT123; fp_visid=dd2dc29a93cdeb08e7f34095c63d9ce2; userTimeZone=Asia%2FShanghai; _gcl_au=1.1.1998399972.1778826860; _ga=GA1.1.975928080.1778826860; Hm_lvt_6ada669245fc6950ae4a2c0a86931766=1778826860; HMACCOUNT=63CCEF78463805E7; TDC_itoken=833381603%3A1778826880; fd_tk=219cf99b6d055b4939e03f48ed46876b; region=US; _clck=7pcnhe%5E2%5Eg65%5E0%5E2326; Hm_lpvt_6ada669245fc6950ae4a2c0a86931766=1779068983; _clsk=1rzw0ye%5E1779069625141%5E29%5E1%5Ewww.clarity.ms%2Feus-h%2Fcollect; _ga_L5CVVC7GWT=GS2.1.s1779068715$o4$g1$t1779069625$j55$l0$h2022175277; _ga_GD8ST04HB5=GS2.1.s1779068715$o4$g1$t1779069625$j55$l0$h744959042; _ga_J8P3E5KDGJ=GS2.1.s1779068715$o4$g1$t1779069625$j55$l0$h614116577' \
  -H 'fm-sign: 204c4a64b64a904c7adca9cb3f26b260' \
  -H 'lang: ZH_CN' \
  -H 'priority: u=1, i' \
  -H 'referer: https://www.fastmoss.com/zh/e-commerce/hotvideo?region=US&page=1&l1_cid=14&l2_cid=849032&l3_cid=601480' \
  -H 'region: US' \
  -H 'sec-ch-ua: "Not?A_Brand";v="99", "Chromium";v="130"' \
  -H 'sec-ch-ua-mobile: ?0' \
  -H 'sec-ch-ua-platform: "Windows"' \
  -H 'sec-fetch-dest: empty' \
  -H 'sec-fetch-mode: cors' \
  -H 'sec-fetch-site: same-origin' \
  -H 'source: pc' \
  -H 'user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800'
```

## 请求参数

| 参数 | 示例值 | 说明 |
| --- | --- | --- |
| `page` | `1` | 页码。 |
| `pagesize` | `10` | 每页数量。 |
| `order` | `1,2` | 排序字段和排序方向。 |
| `rank_type` | `7` | 榜单类型。 |
| `region` | `US` | 国家/地区编码。 |
| `l1_cid` | `14` | 一级类目 ID。 |
| `l2_cid` | `849032` | 二级类目 ID。 |
| `l3_cid` | `601480` | 三级类目 ID。 |
| `_time` | `1779069628` | 请求时间戳，通常参与签名校验。 |
| `cnonce` | `77330160` | 客户端随机数，通常参与签名校验。 |


## 视频商品榜字段映射

| Excel标题 | API标题 | 映射要处理的描述 |
| --- | --- | --- |
| 商品标题 | `product.title` / `title` / `product_title` | 取商品标题；视频商品榜可能把商品信息放在 `product` 子对象中，以实际返回字段为准。 |
| 商品售价 | `product.real_price` / `real_price` / `price` | 优先取商品展示售价，保留币种符号和价格区间。 |
| 商品分类 | `product.category_name` / `category_name` / `all_category_name` | 分类数组需按层级拼接；若只有一级分类则直接取该值。 |
| 商品封面 | `product.cover` / `cover` / `img` | 取商品封面 URL，优先使用商品对象中的封面字段。 |
| 视频标题 | `video.title` / `aweme_title` / `video_title` | 取视频标题；若接口返回为空则导出空值。 |
| 视频播放量 | `play_count` / `video_play_count` / `video.play_count` | 取当前视频播放量数值。 |
| 视频销量 | `sold_count` / `video_sold_count` | 取当前视频带来的销量数值。 |
| 视频地址 | `video_url` / `aweme_url` / `video.share_url` | 取 TikTok 视频地址；若只返回视频 ID，需拼接 TikTok 视频 URL。 |
| 视频总销量 | `total_sold_count` / `product_total_sold_count` | 取该商品在视频榜口径下的累计销量。 |
| 视频总销售额 | `total_sale_amount` / `product_total_sale_amount` | 取该商品在视频榜口径下的累计销售额。 |
| 总播放量 | `total_play_count` / `play_count_total` | 取该商品关联视频的总播放量。 |
| 总点赞量 | `total_digg_count` / `digg_count_total` / `total_like_count` | 取该商品关联视频的总点赞量。 |
| 预估商品上架时间 | `product.launch_time` / `launch_time` | 直接取商品上架时间。 |
| TikTok商品链接 | `detail_url` / `product.detail_url` | 直接取 TikTok 商品落地页；若为空，用 `product_id + region` 拼接。 |
| FastMoss商品详情页链接 | `product_id` / `product.product_id` | 需拼接为 `https://www.fastmoss.com/zh/e-commerce/detail/{product_id}`。 |

