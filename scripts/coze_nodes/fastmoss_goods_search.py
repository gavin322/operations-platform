# ????????? 'args' ?????????????? 'ret' ????
# ?????? FastMoss?商品搜索?????????????????
# fm-sign ????? scripts/fast_moss/gen_curl.py ?????

API_INFO = {'name': '商品搜索', 'method': 'GET', 'path': '/api/goods/V2/search', 'doc_section': '# 商品搜索', 'request_params': [{'name': 'page', 'example': '1', 'description': '页码。'}, {'name': 'pagesize', 'example': '10', 'description': '每页数量。'}, {'name': 'order', 'example': '2,2', 'description': '排序字段和排序方向。'}, {'name': 'region', 'example': 'US', 'description': '国家/地区编码。'}, {'name': 'is_local', 'example': '1', 'description': '是否本土商品筛选。'}, {'name': 'is_new', 'example': '1', 'description': '是否新品筛选。'}, {'name': 'is_free_shipping', 'example': '1', 'description': '是否包邮筛选。'}, {'name': 'is_hot_sale', 'example': '1', 'description': '是否热销筛选。'}, {'name': 'off_shelves', 'example': '-1', 'description': '商品状态筛选，-1 通常表示全部。'}, {'name': 'l1_cid', 'example': '14', 'description': '一级类目 ID。'}, {'name': 'l2_cid', 'example': '按筛选条件传入', 'description': '二级类目 ID；未传表示不限制二级类目。'}, {'name': 'l3_cid', 'example': '按筛选条件传入', 'description': '三级类目 ID；未传表示不限制三级类目。'}, {'name': 'is_cross_border', 'example': '1', 'description': '是否跨境筛选。'}, {'name': '_time', 'example': '1779068910', 'description': '请求时间戳，通常参与签名校验。'}, {'name': 'cnonce', 'example': '87890777', 'description': '客户端随机数，通常参与签名校验。'}], 'response_mapping': [{'excel_title': '商品名称', 'api_title': 'title', 'description': '直接取值。'}, {'excel_title': '商品状态', 'api_title': 'off_shelves', 'description': '0 转为在售，其他值按接口状态映射。'}, {'excel_title': '店铺名称', 'api_title': 'shop_info.name / shop_name', 'description': '优先取 shop_info.name，空时取 shop_name。'}, {'excel_title': '国家/地区', 'api_title': 'region', 'description': '直接取国家/地区编码。'}, {'excel_title': '商品分类', 'api_title': 'category_name', 'description': '数组转字符串。'}, {'excel_title': '售价', 'api_title': 'price', 'description': '直接取展示价格。'}, {'excel_title': '佣金比例', 'api_title': 'crate_show / crate', 'description': '优先取展示值。'}, {'excel_title': '7天销量', 'api_title': 'day7_sold_count', 'description': '直接取近 7 天销量。'}, {'excel_title': '7天销售额', 'api_title': 'day7_sale_amount', 'description': '直接取近 7 天销售额。'}, {'excel_title': '总销量', 'api_title': 'sold_count', 'description': '直接取累计销量。'}, {'excel_title': '总销售额', 'api_title': 'sale_amount', 'description': '直接取累计销售额。'}, {'excel_title': '带货达人总数', 'api_title': 'relate_author_count', 'description': '直接取带货达人总数。'}, {'excel_title': '达人出单率', 'api_title': 'author_order_rate_show / author_order_rate', 'description': '优先取展示值。'}, {'excel_title': '带货视频总数', 'api_title': 'relate_video_count', 'description': '直接取带货视频总数。'}, {'excel_title': '带货直播总数', 'api_title': 'relate_live_count', 'description': '直接取带货直播总数。'}, {'excel_title': '商品图片', 'api_title': 'img', 'description': '直接取图片 URL。'}, {'excel_title': 'FastMoss商品详情页地址', 'api_title': 'product_id', 'description': '拼接 FastMoss 商品详情页 URL。'}, {'excel_title': 'TikTok商品落地页地址', 'api_title': 'detail_url', 'description': '直接取 TikTok 商品落地页。'}, {'excel_title': 'FastMoss店铺详情页地址', 'api_title': 'shop_info.seller_id', 'description': '拼接 FastMoss 店铺详情页 URL。'}, {'excel_title': '预估商品上架时间', 'api_title': 'launch_time', 'description': '直接取上架时间。'}]}
ENDPOINT = '/api/goods/V2/search'
DEFAULT_QUERY_PARAMS = {'page': '1', 'pagesize': '10', 'order': '2,2', 'region': 'US', 'is_local': '1', 'is_new': '1', 'is_free_shipping': '1', 'is_hot_sale': '1', 'off_shelves': '-1', 'l1_cid': '14', 'l2_cid': '按筛选条件传入', 'l3_cid': '按筛选条件传入', 'is_cross_border': '1'}
REFERER_PATH = '/zh/e-commerce/search'
REFERER_PARAM_KEYS = ['region', 'page', 'is_local', 'is_new', 'is_free_shipping', 'is_hot_sale', 'off_shelves', 'l1_cid', 'l2_cid', 'l3_cid', 'is_cross_border']
INPUT_SCHEMA = {'request_params': [{'name': 'page', 'example': '1', 'description': '页码。'}, {'name': 'pagesize', 'example': '10', 'description': '每页数量。'}, {'name': 'order', 'example': '2,2', 'description': '排序字段和排序方向。'}, {'name': 'region', 'example': 'US', 'description': '国家/地区编码。'}, {'name': 'is_local', 'example': '1', 'description': '是否本土商品筛选。'}, {'name': 'is_new', 'example': '1', 'description': '是否新品筛选。'}, {'name': 'is_free_shipping', 'example': '1', 'description': '是否包邮筛选。'}, {'name': 'is_hot_sale', 'example': '1', 'description': '是否热销筛选。'}, {'name': 'off_shelves', 'example': '-1', 'description': '商品状态筛选，-1 通常表示全部。'}, {'name': 'l1_cid', 'example': '14', 'description': '一级类目 ID。'}, {'name': 'l2_cid', 'example': '按筛选条件传入', 'description': '二级类目 ID；未传表示不限制二级类目。'}, {'name': 'l3_cid', 'example': '按筛选条件传入', 'description': '三级类目 ID；未传表示不限制三级类目。'}, {'name': 'is_cross_border', 'example': '1', 'description': '是否跨境筛选。'}, {'name': '_time', 'example': '1779068910', 'description': '请求时间戳，通常参与签名校验。'}, {'name': 'cnonce', 'example': '87890777', 'description': '客户端随机数，通常参与签名校验。'}], 'extra_inputs': [{'name': 'headers', 'required': False, 'description': 'Extra request headers dict, merged into default headers. Cookie headers are ignored.'}, {'name': 'referer', 'required': False, 'description': 'Custom referer. If omitted, the script builds one from request params.'}, {'name': 'timeout', 'required': False, 'description': 'Request timeout seconds. Default is 30.'}, {'name': 'query_params', 'required': False, 'description': 'Dict used to override or append query parameters in bulk.'}]}
COMMON_HEADERS = [{'name': 'fm-sign', 'description': '接口签名，通常和 query 参数、_time、cnonce 等一起校验。'}, {'name': 'region', 'description': 'Header 中的地区值，建议与 query 参数 region 保持一致。'}, {'name': 'lang', 'description': '语言，例如 ZH_CN。'}, {'name': 'source', 'description': '请求来源，例如 pc。'}, {'name': 'referer', 'description': '对应榜单页面地址，通常与接口筛选条件保持一致。'}]
OUTPUT_KEYS = ['product_name', 'product_status', 'shop_name', 'region', 'category_name', 'price', 'commission_rate', 'day7_sold_count', 'day7_sale_amount', 'total_sold_count', 'total_sale_amount', 'relate_author_count', 'author_order_rate', 'relate_video_count', 'relate_live_count', 'product_image', 'fastmoss_product_url', 'tiktok_product_url', 'fastmoss_shop_url', 'launch_time']
LOOP_LIST_KEY = "goods_search_list"
LOOP_EXTRA_INPUTS = [
    {"name": "cookie", "required": False, "description": "Cookie header value."},
    {"name": LOOP_LIST_KEY, "required": False, "description": "Accumulated result list for Coze loop."},
    {"name": "page", "required": False, "description": "Zero-based loop index; actual request page is index + 1."},
]
_extra_inputs = INPUT_SCHEMA.setdefault("extra_inputs", [])
_extra_input_names = {
    item.get("name") for item in _extra_inputs if isinstance(item, dict)
}
for _item in LOOP_EXTRA_INPUTS:
    if _item["name"] not in _extra_input_names:
        _extra_inputs.append(_item)
import hashlib
import json
import random
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

SALT = "LAA6edGHBkcc3eTiOIRfg89bu9ODA6PB"
BASE_URL = "https://www.fastmoss.com"
DEFAULT_USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800"


def fm_sign(query: str, body: str = "") -> str:
    items = [item for item in query.split("&") if item]
    params = dict(item.split("=", 1) for item in items)

    source = ""
    for key in sorted(params.keys()):
        source += key + params[key] + SALT

    digest = hashlib.md5((source + body).encode()).hexdigest()

    signed = ""
    left, right = 0, len(digest) - 1
    while left < len(digest) and left < right:
        signed += format(int(digest[left], 16) ^ int(digest[right], 16), "x")
        left += 1
        right -= 1
    signed += digest[left:]

    return signed


def normalize_value(value):
    if value is None:
        return None
    if isinstance(value, bool):
        return "1" if value else "0"
    value = str(value)
    if value == "":
        return None
    return value


def build_query_params(input_params):
    query_params = {
        "page": normalize_value(input_params.get("page")) or "1",
        "pagesize": normalize_value(input_params.get("pagesize")) or "10",
    }

    for key in DEFAULT_QUERY_PARAMS.keys():
        if key in ("page", "pagesize"):
            continue
        normalized = normalize_value(input_params.get(key))
        if normalized is not None:
            query_params[key] = normalized

    nested_params = {}
    for key in ("input", "request_params", "query_params"):
        val = input_params.get(key)
        if isinstance(val, dict):
            nested_params.update(val)

    if nested_params:
        for key, value in nested_params.items():
            normalized = normalize_value(value)
            if key in ("page", "pagesize"):
                if input_params.get(key) is not None:
                    continue
                if normalized:
                    query_params[key] = normalized
            elif normalized is None:
                query_params.pop(key, None)
            else:
                query_params[key] = normalized

    if "l1_cid" not in query_params:
        query_params.pop("l2_cid", None)
        query_params.pop("l3_cid", None)
    elif "l2_cid" not in query_params:
        query_params.pop("l3_cid", None)

    query_params["_time"] = normalize_value(input_params.get("_time")) or str(int(time.time()))
    query_params["cnonce"] = normalize_value(input_params.get("cnonce")) or str(random.randint(10000000, 99999999))
    return query_params


def build_query_string(query_params):
    return "&".join(f"{key}={query_params[key]}" for key in sorted(query_params.keys()))


def build_referer(input_params, query_params):
    explicit_referer = input_params.get("referer")
    if explicit_referer:
        return str(explicit_referer)

    parts = []
    for key in REFERER_PARAM_KEYS:
        value = query_params.get(key)
        if value is not None and value != "":
            parts.append(f"{key}={value}")
    return BASE_URL + REFERER_PATH + (("?" + "&".join(parts)) if parts else "")


def build_headers(input_params, query_params, sign):
    headers = {
        "accept": "application/json, text/plain, */*",
        "accept-language": str(input_params.get("accept_language") or "zh-CN,zh;q=0.9"),
        "fm-sign": sign,
        "lang": str(input_params.get("lang") or "ZH_CN"),
        "referer": build_referer(input_params, query_params),
        "region": query_params.get("region", "US"),
        "source": str(input_params.get("source") or "pc"),
        "user-agent": str(input_params.get("user_agent") or DEFAULT_USER_AGENT),
    }

    cookie = input_params.get("cookie")
    if cookie:
        headers["cookie"] = str(cookie)

    extra_headers = input_params.get("headers") or {}
    if isinstance(extra_headers, dict):
        for key, value in extra_headers.items():
            header_key = str(key)
            if header_key.lower() == "cookie":
                continue
            headers[header_key] = str(value)

    headers["fm-sign"] = sign
    return headers


def redact_headers(headers):
    redacted = {}
    for key, value in headers.items():
        redacted[key] = value
    return redacted


def decode_response_body(raw, response_headers):
    content_type = response_headers.get("Content-Type") or response_headers.get("content-type") or ""
    charset = "utf-8"
    if "charset=" in content_type:
        charset = content_type.split("charset=", 1)[1].split(";", 1)[0].strip() or "utf-8"
    return raw.decode(charset, errors="replace")


def parse_json(text):
    try:
        return json.loads(text)
    except Exception:
        return None


def request_api(url, headers, timeout):
    request = Request(url, headers=headers, method="GET")
    try:
        with urlopen(request, timeout=timeout) as response:
            response_headers = dict(response.headers.items())
            text = decode_response_body(response.read(), response_headers)
            return {
                "ok": 200 <= response.status < 300,
                "status_code": response.status,
                "headers": response_headers,
                "json": parse_json(text),
                "text": text,
            }
    except HTTPError as error:
        response_headers = dict(error.headers.items()) if error.headers else {}
        text = decode_response_body(error.read(), response_headers)
        return {
            "ok": False,
            "status_code": error.code,
            "headers": response_headers,
            "json": parse_json(text),
            "text": text,
            "error": str(error),
        }
    except URLError as error:
        return {
            "ok": False,
            "status_code": None,
            "headers": {},
            "json": None,
            "text": "",
            "error": str(error),
        }
    except Exception as error:
        return {
            "ok": False,
            "status_code": None,
            "headers": {},
            "json": None,
            "text": "",
            "error": str(error),
        }


def get_nested_value(item, path):
    current = item
    for part in path.split("."):
        if isinstance(current, dict):
            current = current.get(part)
        else:
            return None
    return current


def first_value(item, api_title):
    for candidate in api_title.split(" / "):
        candidate = candidate.strip()
        if not candidate or candidate == "??????":
            continue
        value = get_nested_value(item, candidate)
        if value is not None and value != "":
            return value
    return None


def join_category(value):
    if isinstance(value, list):
        return "-".join(str(part) for part in value if part is not None and str(part) != "")
    return value


def build_fastmoss_product_url(product_id):
    if not product_id:
        return None
    return f"https://www.fastmoss.com/zh/e-commerce/detail/{product_id}"


def build_fastmoss_shop_url(seller_id):
    if not seller_id:
        return None
    return f"https://www.fastmoss.com/zh/shop-marketing/detail/{seller_id}"


def build_tiktok_product_url(product_id, region):
    if not product_id:
        return None
    region = region or "US"
    return f"https://shop.tiktok.com/view/product/{product_id}?region={region}&local=en"


def map_status(value):
    if value is None:
        return None
    return "on_sale" if str(value) == "0" else "off_shelf"


def compute_special_value(item, excel_title, api_title, index):
    output_key = OUTPUT_KEYS[index] if index < len(OUTPUT_KEYS) else ""
    product_id = first_value(item, "product_id / product.product_id / id")
    seller_id = first_value(item, "shop_info.seller_id / seller_id")
    region = first_value(item, "region / product.region")

    if output_key == "rank":
        return index + 1
    if output_key == "product_status":
        return map_status(first_value(item, api_title))
    if output_key == "fastmoss_product_url":
        return build_fastmoss_product_url(product_id)
    if output_key == "fastmoss_shop_url":
        return build_fastmoss_shop_url(seller_id)
    if output_key == "tiktok_product_url":
        return first_value(item, api_title) or build_tiktok_product_url(product_id, region)
    return None


def map_item(item, index):
    mapped = {}
    if not isinstance(item, dict):
        return mapped

    for index, mapping in enumerate(API_INFO.get("response_mapping", [])):
        excel_title = mapping.get("excel_title")
        api_title = mapping.get("api_title", "")
        value = compute_special_value(item, excel_title, api_title, index)
        if value is None:
            value = first_value(item, api_title)
        if isinstance(value, list):
            value = join_category(value)
        output_key = OUTPUT_KEYS[index] if index < len(OUTPUT_KEYS) else excel_title
        mapped[output_key] = value
    return mapped


def looks_like_record(item):
    if not isinstance(item, dict):
        return False
    record_keys = {
        "product_id",
        "title",
        "cover",
        "img",
        "real_price",
        "price",
        "sold_count",
        "sale_amount",
        "total_sold_count",
        "shop_info",
        "video_url",
        "aweme_url",
        "play_count",
        "product",
        "video",
    }
    return any(key in item for key in record_keys)


def find_first_record_list(value):
    if isinstance(value, list):
        if not value:
            return value
        if any(looks_like_record(item) for item in value):
            return value
        for item in value:
            nested = find_first_record_list(item)
            if nested:
                return nested
        return []
    if isinstance(value, dict):
        preferred_keys = ("list", "rows", "items", "records", "data", "result")
        for key in preferred_keys:
            if key in value:
                nested = find_first_record_list(value[key])
                if nested or (nested == [] and isinstance(value[key], list)):
                    return nested
        for nested_value in value.values():
            nested = find_first_record_list(nested_value)
            if nested:
                return nested
    return []


def find_records(payload):
    if isinstance(payload, list):
        return payload if any(looks_like_record(item) for item in payload) else []
    if not isinstance(payload, dict):
        return []
    if looks_like_record(payload):
        return [payload]
    return find_first_record_list(payload)


def build_message(response):
    if response.get("ok"):
        return "success"
    return response.get("error") or response.get("text") or "request failed"


def find_total_count(payload):
    if not isinstance(payload, dict):
        return None
    for key in ("total_count", "total", "count"):
        if key in payload and payload[key] is not None:
            return payload[key]
    data = payload.get("data")
    if isinstance(data, dict):
        for key in ("total_count", "total", "count"):
            if key in data and data[key] is not None:
                return data[key]
    return None


def build_output(response, loop_list=None, active_page=None):
    payload = response.get("json")
    records = find_records(payload)
    data = [map_item(item, index) for index, item in enumerate(records)]

    total_count = find_total_count(payload)
    if total_count is None:
        total_count = len(data)

    if not isinstance(loop_list, list):
        loop_list = []
    loop_list.extend(data)

    if isinstance(payload, dict):
        message = payload.get("message") or payload.get("msg") or build_message(response)
    else:
        message = build_message(response)
    return {
        "status": response.get("status_code"),
        "message": message,
        "total_count": total_count,
        "page": active_page,
        LOOP_LIST_KEY: loop_list,
        "data": data,
        "raw": payload if payload is not None else response.get("text"),
    }


async def main(args: Args) -> Output:
    input_params = args.params

    explicit_page = input_params.get("page")
    if explicit_page is not None:
        try:
            input_params["page"] = str(int(explicit_page) + 1)
        except (ValueError, TypeError):
            pass

    query_params = build_query_params(input_params)
    query_string = build_query_string(query_params)
    sign = fm_sign(query_string)
    url = BASE_URL + ENDPOINT + "?" + query_string
    headers = build_headers(input_params, query_params, sign)
    timeout = int(input_params.get("timeout") or 30)

    loop_list = input_params.get(LOOP_LIST_KEY)
    active_page = query_params.get("page")

    response = request_api(url, headers, timeout)
    return build_output(response, loop_list, active_page)
