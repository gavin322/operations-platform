import json

async def main(args: Args) -> Output:
    params = args.params

    # LLM 节点的 JSON 字符串可能在 'output' 或 'output_for' 字段中
    raw = params.get('output') or params.get('output_for') or '{}'
    parsed = json.loads(raw)

    ret: Output = {
        "result": {
            "original_title": parsed['original_title'],
            "language": parsed.get('language', 'en'),
            "optimized_title": parsed['optimized_title'],
            "title_length": parsed['title_length'],
            "compliance_ok": parsed['compliance_check']['issues'] == [],
            "changes": parsed['changes'],
            "structure_breakdown": parsed['structure_breakdown'],
        }
    }
    return ret
