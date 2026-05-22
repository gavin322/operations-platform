import hashlib
import json
import random
import re
import time
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

SALT = "LAA6edGHBkcc3eTiOIRfg89bu9ODA6PB"
BASE_URL = "https://www.fastmoss.com"
LOGIN_PATH = "/api/user/login"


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

    body = json.dumps({
        "phone": params['userName'],
        "password": params['password'],
        "account": params['userName'],
        "area_code": "86",
        "action": 0,
        "source": "1",
        "type": "1",
    })

    sign = fm_sign(query_string, body)

    url = f"{BASE_URL}{LOGIN_PATH}?_time={_time}&cnonce={cnonce}"
    headers = {
        "accept": "application/json, text/plain, */*",
        "accept-language": "zh-CN,zh;q=0.9",
        "content-type": "application/json",
        "cookie": params['cookie'],
        "fm-sign": sign,
        "lang": "ZH_CN",
        "origin": "https://www.fastmoss.com",
        "referer": "https://www.fastmoss.com/zh/account/center",
        "region": "US",
        "source": "pc",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800",
    }

    request = Request(url, data=body.encode("utf-8"), headers=headers, method="POST")
    try:
        with urlopen(request, timeout=30) as response:
            raw = response.read()
            result = json.loads(raw.decode("utf-8"))

            if result.get("code") == 200:
                token = result["data"]["token"]
                uid = result["data"]["user_info"]["uid"]
                nickname = result["data"]["user_info"]["nickname"]
                ret: Output = {
                    "ok": True,
                    "token": token,
                    "uid": uid,
                    "nickname": nickname,
                    "cookie": re.sub(r";\s*fd_tk=[^;]*", "", params['cookie']) + f"; fd_tk={token}",
                }
            else:
                ret: Output = {
                    "ok": False,
                    "code": result.get("code"),
                    "msg": result.get("msg"),
                }
            return ret
    except HTTPError as error:
        raw = error.read()
        try:
            result = json.loads(raw.decode("utf-8"))
        except Exception:
            result = {}
        ret: Output = {
            "ok": False,
            "code": result.get("code"),
            "msg": result.get("msg"),
            "error": str(error),
        }
        return ret
    except URLError as error:
        ret: Output = {
            "ok": False,
            "msg": str(error),
            "error": str(error),
        }
        return ret
