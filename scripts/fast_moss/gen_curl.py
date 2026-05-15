import hashlib
import time
import random

SALT = "LAA6edGHBkcc3eTiOIRfg89bu9ODA6PB"

def fm_sign(query: str, body: str = "") -> str:
    params = dict(item.split("=", 1) for item in query.split("&"))

    o = ""
    for k in sorted(params.keys()):
        o += k + params[k] + SALT

    r = hashlib.md5((o + body).encode()).hexdigest()

    a = ""
    i, c = 0, len(r) - 1
    while i < len(r) and i < c:
        a += format(int(r[i], 16) ^ int(r[c], 16), 'x')
        i += 1
        c -= 1
    a += r[i:]

    return a

def generate_curl():
    # 当前时间戳
    _time = int(time.time())
    # 随机数 (8 位数字)
    cnonce = random.randint(10000000, 99999999)

    # 请求参数 (去掉 l2_cid)
    params = {
        "pagesize": "10",
        "page": "1",
        "order": "1,2",
        "rank_type": "11",
        "region": "US",
        "l1_cid": "10",
        "_time": str(_time),
        "cnonce": str(cnonce)
    }

    # 按 key 排序构造 query string
    query_list = sorted(params.items())
    query_string = "&".join(f"{k}={v}" for k, v in query_list)

    # 计算签名
    fm_sign_value = fm_sign(query_string)

    # 生成 curl 命令
    curl_cmd = f'''curl -X GET "https://www.fastmoss.com/api/goods/newProduct?{query_string}" \\
  -H "authority: www.fastmoss.com" \\
  -H "accept: application/json, text/plain, */*" \\
  -H "accept-encoding: gzip, deflate, br, zstd" \\
  -H "accept-language: zh-CN,zh;q=0.9" \\
  -H "fm-sign: {fm_sign_value}" \\
  -H "lang: ZH_CN" \\
  -H "priority: u=1, i" \\
  -H "referer: https://www.fastmoss.com/zh/e-commerce/newProducts?page=1&l1_cid=10&region=US" \\
  -H "region: US" \\
  -H "sec-ch-ua: "Not?A_Brand";v="99", "Chromium";v="130"" \\
  -H "sec-ch-ua-mobile: ?0" \\
  -H "sec-ch-ua-platform: "Windows"" \\
  -H "sec-fetch-dest: empty" \\
  -H "sec-fetch-mode: cors" \\
  -H "sec-fetch-site: same-origin" \\
  -H "source: pc" \\
  -H "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800"'''

    print(curl_cmd)
    print("\n" + "="*50)
    print(f"_time: {_time}")
    print(f"cnonce: {cnonce}")
    print(f"fm-sign: {fm_sign_value}")

if __name__ == "__main__":
    generate_curl()
    print("\n\n提示：如果只返回 3 条数据，可能是:")
    print("1. 数据库中新商品实际只有 3 条")
    print("2. pagesize 是最大返回数量限制，不是保证返回条数")
    print("3. 可以尝试调整 pagesize 或更换时间段查询")
