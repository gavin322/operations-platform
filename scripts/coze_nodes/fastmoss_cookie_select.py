async def main(args: Args) -> Output:
    params = args.params

    login_cookie = params['loginCookie'] if 'loginCookie' in params else ""
    row_cookie = params['rowCookie'] if 'rowCookie' in params else ""
    raw_cookie = params['rawCookie'] if 'rawCookie' in params else ""

    cookie = login_cookie if login_cookie else row_cookie or raw_cookie

    ret: Output = {
        "cookie": cookie,
    }
    return ret
