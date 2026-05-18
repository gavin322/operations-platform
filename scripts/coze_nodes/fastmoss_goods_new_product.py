# ????????? 'args' ?????????????? 'ret' ????
# ?????? FastMoss?新品榜?????????????????
# fm-sign ????? scripts/fast_moss/gen_curl.py ?????

API_INFO = {'name': '新品榜', 'method': 'GET', 'path': '/api/goods/newProduct', 'doc_section': '# 新品榜', 'request_params': [{'name': 'rank_type', 'example': '11', 'description': '榜单类型。'}, {'name': 'd_type', 'example': '2026-05-18', 'description': '????? YYYY-MM-DD?'}, {'name': 'page', 'example': '1', 'description': '页码。'}, {'name': 'order', 'example': '1,2', 'description': '排序字段和排序方向。'}, {'name': 'pagesize', 'example': '10', 'description': '每页数量。'}, {'name': 'region', 'example': 'US', 'description': '国家/地区编码。'}, {'name': 'l1_cid', 'example': '14', 'description': '一级类目 ID。'}, {'name': 'l2_cid', 'example': '849032', 'description': '二级类目 ID。'}, {'name': 'l3_cid', 'example': '601454', 'description': '三级类目 ID。'}, {'name': 'is_cross_border', 'example': '1', 'description': '是否跨境筛选。'}, {'name': '_time', 'example': '1779069519', 'description': '请求时间戳，通常参与签名校验。'}, {'name': 'cnonce', 'example': '96174795', 'description': '客户端随机数，通常参与签名校验。'}], 'response_mapping': [{'excel_title': '排名', 'api_title': '接口列表顺序', 'description': '按分页和列表顺序计算。'}, {'excel_title': '商品名称', 'api_title': 'title', 'description': '直接取商品标题。'}, {'excel_title': '商品封面', 'api_title': 'cover / img', 'description': '优先取 cover，空时取 img。'}, {'excel_title': '商品售价', 'api_title': 'real_price / price', 'description': '优先取 real_price。'}, {'excel_title': '国家/地区', 'api_title': 'region', 'description': '直接取国家/地区编码。'}, {'excel_title': '所属店铺', 'api_title': 'shop_info.name / shop_name', 'description': '优先取 shop_info.name。'}, {'excel_title': '店铺封面', 'api_title': 'shop_info.avatar / shop_info.avatar_oss', 'description': '优先取完整 URL。'}, {'excel_title': '店铺销量', 'api_title': 'shop_info.sold_count', 'description': '直接取店铺累计销量。'}, {'excel_title': '商品分类', 'api_title': 'all_category_name / category_name', 'description': '按分类层级拼接。'}, {'excel_title': '佣金比例', 'api_title': 'commission_rate_show / commission_rate / crate_show / crate', 'description': '优先取展示值。'}, {'excel_title': '销量', 'api_title': 'sold_count', 'description': '直接取新品榜周期内销量。'}, {'excel_title': '销量环比', 'api_title': 'sold_count_inc_rate_show / sold_count_inc_rate', 'description': '空或无环比时导出 -。'}, {'excel_title': '销售额', 'api_title': 'sale_amount', 'description': '直接取销售额。'}, {'excel_title': '总销量', 'api_title': 'total_sold_count', 'description': '直接取累计销量。'}, {'excel_title': '商品状态', 'api_title': 'off_shelves', 'description': '0 转为在售，其他值按接口状态映射。'}, {'excel_title': '预估商品上架时间', 'api_title': 'launch_time', 'description': '直接取上架时间。'}]}
ENDPOINT = '/api/goods/newProduct'
DEFAULT_QUERY_PARAMS = {'rank_type': '11', 'page': '1', 'order': '1,2', 'pagesize': '10', 'region': 'US', 'l1_cid': '14', 'l2_cid': '849032', 'l3_cid': '601454', 'is_cross_border': '1', 'd_type': None}
REFERER_PATH = '/zh/e-commerce/newProducts'
REFERER_PARAM_KEYS = ['region', 'page', 'd_type', 'l1_cid', 'l2_cid', 'l3_cid', 'is_cross_border']
INPUT_SCHEMA = {'request_params': [{'name': 'rank_type', 'example': '11', 'description': '榜单类型。'}, {'name': 'd_type', 'example': '2026-05-18', 'description': '????? YYYY-MM-DD?'}, {'name': 'page', 'example': '1', 'description': '页码。'}, {'name': 'order', 'example': '1,2', 'description': '排序字段和排序方向。'}, {'name': 'pagesize', 'example': '10', 'description': '每页数量。'}, {'name': 'region', 'example': 'US', 'description': '国家/地区编码。'}, {'name': 'l1_cid', 'example': '14', 'description': '一级类目 ID。'}, {'name': 'l2_cid', 'example': '849032', 'description': '二级类目 ID。'}, {'name': 'l3_cid', 'example': '601454', 'description': '三级类目 ID。'}, {'name': 'is_cross_border', 'example': '1', 'description': '是否跨境筛选。'}, {'name': '_time', 'example': '1779069519', 'description': '请求时间戳，通常参与签名校验。'}, {'name': 'cnonce', 'example': '96174795', 'description': '客户端随机数，通常参与签名校验。'}], 'extra_inputs': [{'name': 'headers', 'required': False, 'description': 'Extra request headers dict, merged into default headers. Cookie headers are ignored.'}, {'name': 'referer', 'required': False, 'description': 'Custom referer. If omitted, the script builds one from request params.'}, {'name': 'timeout', 'required': False, 'description': 'Request timeout seconds. Default is 30.'}, {'name': 'query_params', 'required': False, 'description': 'Dict used to override or append query parameters in bulk.'}]}
COMMON_HEADERS = [{'name': 'fm-sign', 'description': '接口签名，通常和 query 参数、_time、cnonce 等一起校验。'}, {'name': 'region', 'description': 'Header 中的地区值，建议与 query 参数 region 保持一致。'}, {'name': 'lang', 'description': '语言，例如 ZH_CN。'}, {'name': 'source', 'description': '请求来源，例如 pc。'}, {'name': 'referer', 'description': '对应榜单页面地址，通常与接口筛选条件保持一致。'}]
OUTPUT_KEYS = ['rank', 'product_name', 'product_cover', 'product_price', 'region', 'shop_name', 'shop_avatar', 'shop_sold_count', 'category_name', 'commission_rate', 'sold_count', 'sold_count_inc_rate', 'sale_amount', 'total_sold_count', 'product_status', 'launch_time']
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

    nested_params = input_params.get("query_params") or input_params.get("request_params") or {}
    if isinstance(nested_params, dict):
        for key, value in nested_params.items():
            normalized = normalize_value(value)
            if key in ("page", "pagesize"):
                query_params[key] = normalized or ("1" if key == "page" else "10")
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
    return "??" if str(value) == "0" else "??/???"


def compute_special_value(item, excel_title, api_title, index):
    product_id = first_value(item, "product_id / product.product_id / id")
    seller_id = first_value(item, "shop_info.seller_id / seller_id")
    region = first_value(item, "region / product.region")

    if api_title == "??????" or excel_title == "??":
        return index + 1
    if "????" in excel_title:
        return map_status(first_value(item, api_title))
    if "FastMoss" in excel_title and "????" in excel_title:
        return build_fastmoss_product_url(product_id)
    if "FastMoss" in excel_title and "??" in excel_title:
        return build_fastmoss_shop_url(seller_id)
    if "TikTok" in excel_title and "??" in excel_title:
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


def find_records(payload):
    if isinstance(payload, list):
        return payload
    if not isinstance(payload, dict):
        return []

    for path in (
        "data.list",
        "data.data",
        "data.items",
        "data.records",
        "data",
        "list",
        "items",
        "records",
    ):
        value = get_nested_value(payload, path)
        if isinstance(value, list):
            return value

    return [payload]


def build_message(response):
    if response.get("ok"):
        return "success"
    return response.get("error") or response.get("text") or "request failed"


def build_output(response):
    payload = response.get("json")
    records = find_records(payload)
    data = [map_item(item, index) for index, item in enumerate(records)]
    if isinstance(payload, dict):
        message = payload.get("message") or payload.get("msg") or build_message(response)
    else:
        message = build_message(response)
    return {
        "status": response.get("status_code"),
        "message": message,
        "data": data,
        "raw": payload if payload is not None else response.get("text"),
    }


async def main(args: Args) -> Output:
    input_params = args.params
    query_params = build_query_params(input_params)
    query_string = build_query_string(query_params)
    sign = fm_sign(query_string)
    url = BASE_URL + ENDPOINT + "?" + query_string
    headers = build_headers(input_params, query_params, sign)
    timeout = int(input_params.get("timeout") or 30)

    response = request_api(url, headers, timeout)
    return build_output(response)
