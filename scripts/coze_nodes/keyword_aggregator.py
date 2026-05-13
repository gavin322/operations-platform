# 在这里，您可以通过 'args'  获取节点中的输入变量，并通过 'ret' 输出结果
# 'args' 已经被准确地注入到环境中
# 下面是一个示例，首先获取节点的全部输入参数 params，其次获取其中参数名为'input'的值：
# params = args.params;
# input = params['input'];
# 下面是一个示例，输出一个包含多种数据类型的 'ret' 对象：
# ret: Output =  { "name": '小明', "hobbies": ["看书", "旅游"] };

async def main(args: Args) -> Output:
    params = args.params

    # 获取两个入参
    db_result = params['db_result']  # 数据库查询结果，格式：[{"category": "...", "keyword": "...", "priority": "...", "strategy_note": "...", "substitutes": "..."}]
    aggregated_result = params['aggregated_result']  # 结果聚合常量（列表）

    # 将数据库查询结果添加到聚合结果中
    if isinstance(db_result, list):
        aggregated_result.extend(db_result)

    # 构建输出对象
    ret: Output = {
        "aggregated_result": aggregated_result,  # 聚合后的完整结果
        "total_count": len(aggregated_result)  # 聚合后总条数
    }
    return ret
