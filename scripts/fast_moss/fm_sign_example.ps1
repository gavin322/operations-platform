# FastMoss API 调用示例
# 需要先用 Python 计算签名

# 1. 先计算签名 (在 Python 中执行)
# from fm_sign import fm_sign
# sign = fm_sign("pagesize=10&page=1&order=1%2C2&rank_type=11&region=US&l1_cid=10&l2_cid=852616&_time=1778828298&cnonce=45908659")
# print(sign)  # 输出签名值

$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$session.UserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800"
$session.Cookies.Add((New-Object System.Net.Cookie("NEXT_LOCALE", "zh", "/", "www.fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("refCode", "TT123", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("fp_visid", "dd2dc29a93cdeb08e7f34095c63d9ce2", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("userTimeZone", "Asia%2FShanghai", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("_gcl_au", "1.1.1998399972.1778826860", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("_ga", "GA1.1.975928080.1778826860", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("Hm_lvt_6ada669245fc6950ae4a2c0a86931766", "1778826860", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("HMACCOUNT", "63CCEF78463805E7", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("_clck", "7pcnhe%5E2%5Eg62%5E0%5E2326", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("TDC_itoken", "833381603%3A1778826880", "/", "www.fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("fd_tk", "219cf99b6d055b4939e03f48ed46876b", "/", ".www.fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("region", "US", "/", "www.fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("Hm_lpvt_6ada669245fc6950ae4a2c0a86931766", "1778828250", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("_clsk", "aabglq%5E1778828286247%5E13%5E0%5Ewww.clarity.ms%2Feus2%2Fcollect", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("_ga_L5CVVC7GWT", "GS2.1.s1778826859`$o1`$g1`$t1778828297`$j49`$l0`$h259860356", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("_ga_GD8ST04HB5", "GS2.1.s1778826859`$o1`$g1`$t1778828297`$j49`$l0`$h1158860256", "/", ".fastmoss.com")))
$session.Cookies.Add((New-Object System.Net.Cookie("_ga_J8P3E5KDGJ", "GS2.1.s1778826862`$o1`$g1`$t1778828297`$j49`$l0`$h1303089293", "/", ".fastmoss.com")))

# API 参数 (注意：需要按 key 排序)
$queryParams = @{
    "pagesize" = "10"
    "page" = "1"
    "order" = "1,2"
    "rank_type" = "11"
    "region" = "US"
    "l1_cid" = "10"
    "l2_cid" = "852616"
    "_time" = "1778828298"
    "cnonce" = "45908659"
}

# 构造查询字符串 (按 key 排序)
$sortedKeys = $queryParams.Keys | Sort-Object
$queryString = ($sortedKeys | ForEach-Object { "$_=$($queryParams[$_])" }) -join "&"

Write-Host "查询字符串：$queryString"

# 【方式一】PowerShell 调用 Python 脚本获取签名
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$signOutput = python -c "import sys; sys.path.insert(0, '$scriptDir'); from fm_sign import fm_sign; print(fm_sign('$queryString'))"
$fmSign = $signOutput.Trim()
Write-Host "签名值：$fmSign"

# 【方式二】直接在 Python 中计算 (如果需要)
# python "$scriptDir\calc_sign.py" "$queryString"

$uri = "https://www.fastmoss.com/api/goods/newProduct?$queryString"

$response = Invoke-WebRequest -UseBasicParsing -Uri $uri `
    -WebSession $session `
    -Method GET `
    -Headers @{
        "authority" = "www.fastmoss.com"
        "accept" = "application/json, text/plain, */*"
        "accept-encoding" = "gzip, deflate, br, zstd"
        "accept-language" = "zh-CN,zh;q=0.9"
        "fm-sign" = $fmSign
        "lang" = "ZH_CN"
        "priority" = "u=1, i"
        "referer" = "https://www.fastmoss.com/zh/e-commerce/newProducts?page=1&l1_cid=10&region=US&l2_cid=852616"
        "region" = "US"
        "sec-ch-ua" = '"Not?A_Brand";v="99", "Chromium";v="130"'
        "sec-ch-ua-mobile" = "?0"
        "sec-ch-ua-platform" = '"Windows"'
        "sec-fetch-dest" = "empty"
        "sec-fetch-mode" = "cors"
        "sec-fetch-site" = "same-origin"
        "source" = "pc"
        "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.7.0.800"
    }

$response.Content | ConvertFrom-Json | ConvertTo-Json -Depth 10
