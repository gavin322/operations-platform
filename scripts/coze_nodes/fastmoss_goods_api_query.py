# 在这里，您可以通过 'args' 获取节点中的输入变量，并通过 'ret' 输出结果
# 入参建议：
# params = args.params
# query = params.get('input') or params.get('query')
# 支持查询：商品搜索、销量榜、新品榜、热推榜、视频商品榜；为空时返回全部接口信息。

FASTMOSS_GOODS_APIS = [
    {
        "name": "商品搜索",
        "method": "GET",
        "path": "/api/goods/V2/search",
        "doc_section": "# 商品搜索",
        "request_params": [
            {"name": "page", "example": "1", "description": "页码。"},
            {"name": "pagesize", "example": "10", "description": "每页数量。"},
            {"name": "order", "example": "2,2", "description": "排序字段和排序方向。"},
            {"name": "region", "example": "US", "description": "国家/地区编码。"},
            {"name": "is_local", "example": "1", "description": "是否本土商品筛选。"},
            {"name": "is_new", "example": "1", "description": "是否新品筛选。"},
            {"name": "is_free_shipping", "example": "1", "description": "是否包邮筛选。"},
            {"name": "is_hot_sale", "example": "1", "description": "是否热销筛选。"},
            {"name": "off_shelves", "example": "-1", "description": "商品状态筛选，-1 通常表示全部。"},
            {"name": "l1_cid", "example": "14", "description": "一级类目 ID。"},
            {"name": "l2_cid", "example": "按筛选条件传入", "description": "二级类目 ID；未传表示不限制二级类目。"},
            {"name": "l3_cid", "example": "按筛选条件传入", "description": "三级类目 ID；未传表示不限制三级类目。"},
            {"name": "is_cross_border", "example": "1", "description": "是否跨境筛选。"},
            {"name": "_time", "example": "1779068910", "description": "请求时间戳，通常参与签名校验。"},
            {"name": "cnonce", "example": "87890777", "description": "客户端随机数，通常参与签名校验。"},
        ],
        "response_mapping": [
            {"excel_title": "商品名称", "api_title": "title", "description": "直接取值。"},
            {"excel_title": "商品状态", "api_title": "off_shelves", "description": "0 转为在售，其他值按接口状态映射。"},
            {"excel_title": "店铺名称", "api_title": "shop_info.name / shop_name", "description": "优先取 shop_info.name，空时取 shop_name。"},
            {"excel_title": "国家/地区", "api_title": "region", "description": "直接取国家/地区编码。"},
            {"excel_title": "商品分类", "api_title": "category_name", "description": "数组转字符串。"},
            {"excel_title": "售价", "api_title": "price", "description": "直接取展示价格。"},
            {"excel_title": "佣金比例", "api_title": "crate_show / crate", "description": "优先取展示值。"},
            {"excel_title": "7天销量", "api_title": "day7_sold_count", "description": "直接取近 7 天销量。"},
            {"excel_title": "7天销售额", "api_title": "day7_sale_amount", "description": "直接取近 7 天销售额。"},
            {"excel_title": "总销量", "api_title": "sold_count", "description": "直接取累计销量。"},
            {"excel_title": "总销售额", "api_title": "sale_amount", "description": "直接取累计销售额。"},
            {"excel_title": "带货达人总数", "api_title": "relate_author_count", "description": "直接取带货达人总数。"},
            {"excel_title": "达人出单率", "api_title": "author_order_rate_show / author_order_rate", "description": "优先取展示值。"},
            {"excel_title": "带货视频总数", "api_title": "relate_video_count", "description": "直接取带货视频总数。"},
            {"excel_title": "带货直播总数", "api_title": "relate_live_count", "description": "直接取带货直播总数。"},
            {"excel_title": "商品图片", "api_title": "img", "description": "直接取图片 URL。"},
            {"excel_title": "FastMoss商品详情页地址", "api_title": "product_id", "description": "拼接 FastMoss 商品详情页 URL。"},
            {"excel_title": "TikTok商品落地页地址", "api_title": "detail_url", "description": "直接取 TikTok 商品落地页。"},
            {"excel_title": "FastMoss店铺详情页地址", "api_title": "shop_info.seller_id", "description": "拼接 FastMoss 店铺详情页 URL。"},
            {"excel_title": "预估商品上架时间", "api_title": "launch_time", "description": "直接取上架时间。"},
        ],
    },
    {
        "name": "销量榜",
        "method": "GET",
        "path": "/api/goods/saleRank",
        "doc_section": "# 销量榜",
        "request_params": [
            {"name": "page", "example": "1", "description": "页码。"},
            {"name": "pagesize", "example": "10", "description": "每页数量。"},
            {"name": "order", "example": "1,2", "description": "排序字段和排序方向。"},
            {"name": "region", "example": "US", "description": "国家/地区编码。"},
            {"name": "date_type", "example": "2", "description": "时间维度类型。"},
            {"name": "date_value", "example": "2026-20", "description": "时间值，示例表示 2026 年第 20 周。"},
            {"name": "l1_cid", "example": "14", "description": "一级类目 ID。"},
            {"name": "is_cross_border", "example": "1", "description": "是否跨境筛选。"},
            {"name": "l2_cid", "example": "849800", "description": "二级类目 ID。"},
            {"name": "l3_cid", "example": "805648", "description": "三级类目 ID。"},
            {"name": "_time", "example": "1779069465", "description": "请求时间戳，通常参与签名校验。"},
            {"name": "cnonce", "example": "64368144", "description": "客户端随机数，通常参与签名校验。"},
        ],
        "response_mapping": [
            {"excel_title": "商品名称", "api_title": "title", "description": "直接取商品标题。"},
            {"excel_title": "商品ID", "api_title": "product_id", "description": "直接取商品 ID。"},
            {"excel_title": "商品图片", "api_title": "cover", "description": "直接取商品图片 URL。"},
            {"excel_title": "店铺名", "api_title": "shop_info.name", "description": "直接取店铺名称。"},
            {"excel_title": "商品售价", "api_title": "real_price", "description": "直接取展示售价。"},
            {"excel_title": "国家/地区", "api_title": "region", "description": "直接取国家/地区编码。"},
            {"excel_title": "商品分类", "api_title": "all_category_name / category_name", "description": "优先取完整分类路径并拼接。"},
            {"excel_title": "佣金比例", "api_title": "commission_rate_show / commission_rate", "description": "优先取展示值。"},
            {"excel_title": "销量", "api_title": "sold_count", "description": "直接取榜单周期内销量。"},
            {"excel_title": "销量环比", "api_title": "sold_count_inc_rate_show / sold_count_inc_rate", "description": "优先取展示值。"},
            {"excel_title": "总销量", "api_title": "total_sold_count", "description": "直接取累计销量。"},
            {"excel_title": "总销售额", "api_title": "total_sale_amount", "description": "直接取累计销售额。"},
            {"excel_title": "销售额", "api_title": "sale_amount", "description": "直接取榜单周期内销售额。"},
            {"excel_title": "预估商品上架时间", "api_title": "launch_time", "description": "直接取上架时间。"},
            {"excel_title": "店铺总销量", "api_title": "shop_info.sold_count", "description": "直接取店铺累计销量。"},
            {"excel_title": "FastMoss 商品详情页", "api_title": "product_id", "description": "拼接 FastMoss 商品详情页 URL。"},
            {"excel_title": "TikTok 官网商品详情页", "api_title": "detail_url", "description": "直接取 TikTok 商品落地页。"},
            {"excel_title": "FastMoss 店铺详情页", "api_title": "shop_info.seller_id", "description": "拼接 FastMoss 店铺详情页 URL。"},
            {"excel_title": "商品状态", "api_title": "off_shelves", "description": "0 转为在售，其他值按接口状态映射。"},
        ],
    },
    {
        "name": "新品榜",
        "method": "GET",
        "path": "/api/goods/newProduct",
        "doc_section": "# 新品榜",
        "request_params": [
            {"name": "rank_type", "example": "11", "description": "榜单类型。"},
            {"name": "page", "example": "1", "description": "页码。"},
            {"name": "order", "example": "1,2", "description": "排序字段和排序方向。"},
            {"name": "pagesize", "example": "10", "description": "每页数量。"},
            {"name": "region", "example": "US", "description": "国家/地区编码。"},
            {"name": "l1_cid", "example": "14", "description": "一级类目 ID。"},
            {"name": "l2_cid", "example": "849032", "description": "二级类目 ID。"},
            {"name": "l3_cid", "example": "601454", "description": "三级类目 ID。"},
            {"name": "is_cross_border", "example": "1", "description": "是否跨境筛选。"},
            {"name": "_time", "example": "1779069519", "description": "请求时间戳，通常参与签名校验。"},
            {"name": "cnonce", "example": "96174795", "description": "客户端随机数，通常参与签名校验。"},
        ],
        "response_mapping": [
            {"excel_title": "排名", "api_title": "接口列表顺序", "description": "按分页和列表顺序计算。"},
            {"excel_title": "商品名称", "api_title": "title", "description": "直接取商品标题。"},
            {"excel_title": "商品封面", "api_title": "cover / img", "description": "优先取 cover，空时取 img。"},
            {"excel_title": "商品售价", "api_title": "real_price / price", "description": "优先取 real_price。"},
            {"excel_title": "国家/地区", "api_title": "region", "description": "直接取国家/地区编码。"},
            {"excel_title": "所属店铺", "api_title": "shop_info.name / shop_name", "description": "优先取 shop_info.name。"},
            {"excel_title": "店铺封面", "api_title": "shop_info.avatar / shop_info.avatar_oss", "description": "优先取完整 URL。"},
            {"excel_title": "店铺销量", "api_title": "shop_info.sold_count", "description": "直接取店铺累计销量。"},
            {"excel_title": "商品分类", "api_title": "all_category_name / category_name", "description": "按分类层级拼接。"},
            {"excel_title": "佣金比例", "api_title": "commission_rate_show / commission_rate / crate_show / crate", "description": "优先取展示值。"},
            {"excel_title": "销量", "api_title": "sold_count", "description": "直接取新品榜周期内销量。"},
            {"excel_title": "销量环比", "api_title": "sold_count_inc_rate_show / sold_count_inc_rate", "description": "空或无环比时导出 -。"},
            {"excel_title": "销售额", "api_title": "sale_amount", "description": "直接取销售额。"},
            {"excel_title": "总销量", "api_title": "total_sold_count", "description": "直接取累计销量。"},
            {"excel_title": "商品状态", "api_title": "off_shelves", "description": "0 转为在售，其他值按接口状态映射。"},
            {"excel_title": "预估商品上架时间", "api_title": "launch_time", "description": "直接取上架时间。"},
        ],
    },
    {
        "name": "热推榜",
        "method": "GET",
        "path": "/api/goods/popRank",
        "doc_section": "# 热推榜",
        "request_params": [
            {"name": "page", "example": "1", "description": "页码。"},
            {"name": "pagesize", "example": "10", "description": "每页数量。"},
            {"name": "order", "example": "4,2", "description": "排序字段和排序方向。"},
            {"name": "region", "example": "US", "description": "国家/地区编码。"},
            {"name": "l1_cid", "example": "14", "description": "一级类目 ID。"},
            {"name": "l2_cid", "example": "849800", "description": "二级类目 ID。"},
            {"name": "l3_cid", "example": "805648", "description": "三级类目 ID。"},
            {"name": "is_cross_border", "example": "1", "description": "是否跨境筛选。"},
            {"name": "_time", "example": "1779069568", "description": "请求时间戳，通常参与签名校验。"},
            {"name": "cnonce", "example": "36685450", "description": "客户端随机数，通常参与签名校验。"},
        ],
        "response_mapping": [
            {"excel_title": "商品封面链接", "api_title": "cover / img", "description": "优先取 cover。"},
            {"excel_title": "商品名称", "api_title": "title", "description": "直接取商品标题。"},
            {"excel_title": "售价", "api_title": "real_price / price", "description": "优先取 real_price。"},
            {"excel_title": "国家/地区", "api_title": "region", "description": "直接取国家/地区编码。"},
            {"excel_title": "所属店铺名称", "api_title": "shop_info.name / shop_name", "description": "优先取 shop_info.name。"},
            {"excel_title": "店铺总销量", "api_title": "shop_info.sold_count", "description": "直接取店铺累计销量。"},
            {"excel_title": "商品分类", "api_title": "all_category_name / category_name", "description": "按分类层级拼接。"},
            {"excel_title": "佣金比例", "api_title": "commission_rate_show / commission_rate / crate_show / crate", "description": "优先取展示值。"},
            {"excel_title": "总销量", "api_title": "total_sold_count / sold_count", "description": "优先取 total_sold_count。"},
            {"excel_title": "总销售额", "api_title": "total_sale_amount / sale_amount", "description": "优先取 total_sale_amount。"},
            {"excel_title": "关联达人数", "api_title": "author_count / relate_author_count", "description": "取当前榜单周期关联达人数。"},
            {"excel_title": "关联达人总数", "api_title": "total_author_count", "description": "直接取累计关联达人总数。"},
            {"excel_title": "FastMoss商品详情页", "api_title": "product_id", "description": "拼接 FastMoss 商品详情页 URL。"},
            {"excel_title": "TikTok官网商品详情页", "api_title": "detail_url", "description": "直接取 TikTok 商品落地页。"},
            {"excel_title": "FastMoss店铺详情页", "api_title": "shop_info.seller_id", "description": "拼接 FastMoss 店铺详情页 URL。"},
            {"excel_title": "商品状态", "api_title": "off_shelves", "description": "0 转为在售，其他值按接口状态映射。"},
            {"excel_title": "预估商品上架时间", "api_title": "launch_time", "description": "直接取上架时间。"},
        ],
    },
    {
        "name": "视频商品榜",
        "method": "GET",
        "path": "/api/video/hotGoodsVideoGroupByProduct",
        "doc_section": "# 视频商品榜",
        "request_params": [
            {"name": "page", "example": "1", "description": "页码。"},
            {"name": "pagesize", "example": "10", "description": "每页数量。"},
            {"name": "order", "example": "1,2", "description": "排序字段和排序方向。"},
            {"name": "rank_type", "example": "7", "description": "榜单类型。"},
            {"name": "region", "example": "US", "description": "国家/地区编码。"},
            {"name": "l1_cid", "example": "14", "description": "一级类目 ID。"},
            {"name": "l2_cid", "example": "849032", "description": "二级类目 ID。"},
            {"name": "l3_cid", "example": "601480", "description": "三级类目 ID。"},
            {"name": "_time", "example": "1779069628", "description": "请求时间戳，通常参与签名校验。"},
            {"name": "cnonce", "example": "77330160", "description": "客户端随机数，通常参与签名校验。"},
        ],
        "response_mapping": [
            {"excel_title": "商品标题", "api_title": "product.title / title / product_title", "description": "取商品标题。"},
            {"excel_title": "商品售价", "api_title": "product.real_price / real_price / price", "description": "优先取商品展示售价。"},
            {"excel_title": "商品分类", "api_title": "product.category_name / category_name / all_category_name", "description": "分类数组按层级拼接。"},
            {"excel_title": "商品封面", "api_title": "product.cover / cover / img", "description": "取商品封面 URL。"},
            {"excel_title": "视频标题", "api_title": "video.title / aweme_title / video_title", "description": "取视频标题，空则导出空值。"},
            {"excel_title": "视频播放量", "api_title": "play_count / video_play_count / video.play_count", "description": "取当前视频播放量。"},
            {"excel_title": "视频销量", "api_title": "sold_count / video_sold_count", "description": "取当前视频带来的销量。"},
            {"excel_title": "视频地址", "api_title": "video_url / aweme_url / video.share_url", "description": "取 TikTok 视频地址。"},
            {"excel_title": "视频总销量", "api_title": "total_sold_count / product_total_sold_count", "description": "取视频榜口径累计销量。"},
            {"excel_title": "视频总销售额", "api_title": "total_sale_amount / product_total_sale_amount", "description": "取视频榜口径累计销售额。"},
            {"excel_title": "总播放量", "api_title": "total_play_count / play_count_total", "description": "取关联视频总播放量。"},
            {"excel_title": "总点赞量", "api_title": "total_digg_count / digg_count_total / total_like_count", "description": "取关联视频总点赞量。"},
            {"excel_title": "预估商品上架时间", "api_title": "product.launch_time / launch_time", "description": "直接取商品上架时间。"},
            {"excel_title": "TikTok商品链接", "api_title": "detail_url / product.detail_url", "description": "直接取或用 product_id + region 拼接。"},
            {"excel_title": "FastMoss商品详情页链接", "api_title": "product_id / product.product_id", "description": "拼接 FastMoss 商品详情页 URL。"},
        ],
    },
]

COMMON_HEADERS = [
    {"name": "fm-sign", "description": "接口签名，通常和 query 参数、_time、cnonce 等一起校验。"},
    {"name": "region", "description": "Header 中的地区值，建议与 query 参数 region 保持一致。"},
    {"name": "lang", "description": "语言，例如 ZH_CN。"},
    {"name": "source", "description": "请求来源，例如 pc。"},
    {"name": "referer", "description": "对应榜单页面地址，通常与接口筛选条件保持一致。"},
    {"name": "cookie", "description": "包含会话、地区、风控和统计类 Cookie，不建议公开或提交到仓库。"},
]


def matches_api(api, keyword):
    if not keyword:
        return True
    keyword = str(keyword).strip().lower()
    return (
        keyword in api["name"].lower()
        or keyword in api["path"].lower()
        or keyword in api["doc_section"].lower()
    )


async def main(args: Args) -> Output:
    params = args.params
    query = params.get("input") or params.get("query") or params.get("name") or ""

    apis = [api for api in FASTMOSS_GOODS_APIS if matches_api(api, query)]
    ret: Output = {
        "query": query,
        "total_count": len(apis),
        "apis": apis,
        "common_headers": COMMON_HEADERS,
        "note": "该节点返回 docs/fastmoss/商品CURL.md 中整理的接口元信息；不生成 fm-sign，也不自动请求外部接口。",
    }
    return ret
