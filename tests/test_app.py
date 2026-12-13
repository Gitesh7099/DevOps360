import unittest
from app.app import app


class TestDevOps360(unittest.TestCase):

    def setUp(self):
        app.config["TESTING"] = True
        self.client = app.test_client()

    def test_home_endpoint(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.is_json)

    def test_health_endpoint(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)

    def test_invalid_endpoint(self):
        response = self.client.get("/invalid")
        self.assertEqual(response.status_code, 404)


if __name__ == "__main__":
    unittest.main()
