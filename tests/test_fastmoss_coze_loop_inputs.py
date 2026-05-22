import asyncio
import importlib.util
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]


class Args:
    def __init__(self, params):
        self.params = params


def load_node(relative_path):
    module_path = ROOT / relative_path
    module_name = module_path.stem + "_test"
    spec = importlib.util.spec_from_file_location(module_name, module_path)
    module = importlib.util.module_from_spec(spec)
    module.__dict__.update({"Args": Args, "Output": dict})
    spec.loader.exec_module(module)
    return module


class FastMossCozeLoopInputTest(unittest.TestCase):
    CASES = {
        "scripts/coze_nodes/fastmoss_goods_search.py": "goods_search_list",
        "scripts/coze_nodes/fastmoss_goods_pop_rank.py": "pop_rank_list",
        "scripts/coze_nodes/fastmoss_goods_new_product.py": "new_product_list",
        "scripts/coze_nodes/fastmoss_video_goods_rank.py": "video_rank_list",
    }

    def test_outer_page_overrides_nested_page_and_accumulates_named_list(self):
        for relative_path, list_key in self.CASES.items():
            with self.subTest(relative_path=relative_path):
                module = load_node(relative_path)
                captured = {}
                extra_input_names = {
                    item["name"]
                    for item in module.INPUT_SCHEMA.get("extra_inputs", [])
                    if isinstance(item, dict)
                }

                self.assertIn("cookie", extra_input_names)
                self.assertIn("page", extra_input_names)
                self.assertIn(list_key, extra_input_names)

                def fake_request_api(url, headers, timeout):
                    captured["url"] = url
                    captured["headers"] = headers
                    captured["timeout"] = timeout
                    return {
                        "ok": True,
                        "status_code": 200,
                        "json": {
                            "msg": "success",
                            "data": {
                                "total_count": 2,
                                "list": [{"product_id": "p-1", "title": "Product 1"}],
                            },
                        },
                    }

                module.request_api = fake_request_api
                seed_list = [{"product_id": "existing"}]
                result = asyncio.run(
                    module.main(
                        Args(
                            {
                                "cookie": "session=abc",
                                "input": {
                                    "page": "99",
                                    "pagesize": "20",
                                    "region": "US",
                                },
                                "page": 1,
                                list_key: seed_list,
                                "timeout": 7,
                            }
                        )
                    )
                )

                self.assertIn("page=2", captured["url"])
                self.assertNotIn("page=99", captured["url"])
                self.assertEqual("session=abc", captured["headers"]["cookie"])
                self.assertEqual(7, captured["timeout"])
                self.assertEqual("2", result["page"])
                self.assertEqual(2, result["total_count"])
                self.assertIs(result[list_key], seed_list)
                self.assertEqual(2, len(result[list_key]))
                self.assertEqual(result["data"][-1], result[list_key][-1])


if __name__ == "__main__":
    unittest.main()
