import asyncio
import importlib.util
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
SCRIPT_PATH = ROOT / "scripts" / "coze_nodes" / "page_limit_check.py"


class Args:
    def __init__(self, params):
        self.params = params


def load_node():
    spec = importlib.util.spec_from_file_location("page_limit_check_test", SCRIPT_PATH)
    module = importlib.util.module_from_spec(spec)
    module.__dict__.update({"Args": Args, "Output": dict})
    spec.loader.exec_module(module)
    return module


class PageLimitCheckTest(unittest.TestCase):
    def test_marks_page_after_last_page_as_not_queryable(self):
        module = load_node()

        result = asyncio.run(module.main(Args({"page": 51, "total_count": 500})))

        self.assertFalse(result["status"])
        self.assertEqual(50, result["max_page"])

    def test_marks_last_page_as_queryable(self):
        module = load_node()

        result = asyncio.run(module.main(Args({"page": 50, "total_count": 500})))

        self.assertTrue(result["status"])
        self.assertEqual(50, result["max_page"])



if __name__ == "__main__":
    unittest.main()
