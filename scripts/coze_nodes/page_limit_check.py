# 鍦ㄨ繖閲岋紝鎮ㄥ彲浠ラ€氳繃 'args' 鑾峰彇鑺傜偣涓殑杈撳叆鍙橀噺锛屽苟閫氳繃 'ret' 杈撳嚭缁撴灉


def to_int(value, default=0):
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


async def main(args: Args) -> Output:
    params = args.params

    page = to_int(params.get("page"), 1)
    total_count = to_int(params.get("total_count"), 0)
    page_size = to_int(params.get("page_size"), 10)
    if page_size <= 0:
        page_size = 10

    max_page = (total_count + page_size - 1) // page_size if total_count > 0 else 0
    status = page >= 1 and page <= max_page

    ret: Output = {
        "status": status,
        "page": page,
        "total_count": total_count,
        "page_size": page_size,
        "max_page": max_page,
    }
    return ret
