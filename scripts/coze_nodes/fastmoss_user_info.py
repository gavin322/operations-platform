import hashlib
import json
import random
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

SALT = "LAA6edGHBkcc3eTiOIRfg89bu9ODA6PB"
BASE_URL = "https://www.fastmoss.com"
ENDPOINT = "/api/user/index/userInfo"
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


async def main(args: Args) -> Output:
    params = args.params

    _time = str(int(time.time()))
    cnonce = str(random.randint(10000000, 99999999))

    query_params = {"_time": _time, "cnonce": cnonce}
    query_string = "&".join(f"{k}={v}" for k, v in sorted(query_params.items()))
    sign = fm_sign(query_string)

    url = f"{BASE_URL}{ENDPOINT}?_time={_time}&cnonce={cnonce}"

    headers = {
        "accept": "application/json, text/plain, */*",
        "accept-language": "zh-CN,zh;q=0.9",
        "fm-sign": sign,
        "lang": "ZH_CN",
        "referer": "https://www.fastmoss.com/zh/e-commerce/saleslist",
        "region": "US",
        "source": "pc",
        "user-agent": DEFAULT_USER_AGENT,
    }

    cookie = params['cookie'] if 'cookie' in params else None
    if cookie:
        headers["cookie"] = str(cookie)

    request = Request(url, headers=headers, method="GET")
    try:
        with urlopen(request, timeout=30) as response:
            raw = response.read()
            result = json.loads(raw.decode("utf-8"))
            is_login = result.get("code") == 200
            user_info = result.get("data") if is_login else None
            ret: Output = {
                "is_login": is_login,
                "code": result.get("code"),
                "msg": result.get("msg"),
                "user_info": user_info,
            }
            return ret
    except HTTPError as error:
        raw = error.read()
        try:
            result = json.loads(raw.decode("utf-8"))
        except Exception:
            result = {}
        ret: Output = {
            "is_login": False,
            "code": result.get("code"),
            "msg": result.get("msg"),
            "user_info": None,
            "error": str(error),
        }
        return ret
    except URLError as error:
        ret: Output = {
            "is_login": False,
            "code": None,
            "msg": str(error),
            "user_info": None,
            "error": str(error),
        }
        return ret
