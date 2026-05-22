import json
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

BASE_URL = "https://www.fastmoss.com"
LOGOUT_PATH = "/api/user/logout"


async def main(args: Args) -> Output:
    params = args.params

    url = f"{BASE_URL}{LOGOUT_PATH}"
    headers = {
        "accept": "application/json",
        "accept-language": "zh-CN,zh;q=0.9",
        "content-type": "application/json",
        "cookie": params['cookie'],
        "origin": "https://www.fastmoss.com",
        "referer": "https://www.fastmoss.com/zh/e-commerce/saleslist",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800",
    }

    request = Request(url, data=b"{}", headers=headers, method="POST")
    try:
        with urlopen(request, timeout=30) as response:
            raw = response.read()
            result = json.loads(raw.decode("utf-8"))

            if result.get("code") == 200:
                ret: Output = {
                    "ok": True,
                    "code": result.get("code"),
                    "msg": result.get("msg"),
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
