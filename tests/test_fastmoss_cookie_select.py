import asyncio
import importlib.util
from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
SCRIPT_PATH = ROOT / "scripts" / "coze_nodes" / "fastmoss_cookie_select.py"


class Args:
    def __init__(self, params):
        self.params = params


def load_node():
    spec = importlib.util.spec_from_file_location("fastmoss_cookie_select_test", SCRIPT_PATH)
    module = importlib.util.module_from_spec(spec)
    module.__dict__.update({"Args": Args, "Output": dict})
    spec.loader.exec_module(module)
    return module


class FastmossCookieSelectTest(unittest.TestCase):
    def test_uses_row_cookie_when_login_cookie_is_empty(self):
        module = load_node()

        result = asyncio.run(
            module.main(Args({"loginCookie": "", "rowCookie": "ROW_COOKIE_VALUE"}))
        )

        self.assertEqual({"cookie": "ROW_COOKIE_VALUE"}, result)

    def test_login_cookie_has_priority(self):
        module = load_node()

        result = asyncio.run(
            module.main(
                Args(
                    {
                        "loginCookie": "LOGIN_COOKIE_VALUE",
                        "rowCookie": "ROW_COOKIE_VALUE",
                    }
                )
            )
        )

        self.assertEqual({"cookie": "LOGIN_COOKIE_VALUE"}, result)


if __name__ == "__main__":
    unittest.main()
