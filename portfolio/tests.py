from django.test import SimpleTestCase


class HealthzTests(SimpleTestCase):
    # SimpleTestCase raises an error if the view makes any database query

    def test_get_and_head_answer_without_database(self):
        for method in (self.client.get, self.client.head):
            self.assertEqual(method("/healthz").status_code, 200)
