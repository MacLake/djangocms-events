def test_sitemap_does_not_depend_on_accept_language(client):
    headers = (
        "de",
        "en",
        "zh,zh-CN;q=0.9",
    )

    responses = [
        client.get(
            "/sitemap.xml",
            HTTP_ACCEPT_LANGUAGE=language,
        ) for language in headers
    ]

    assert all(response.status_code == 200 for response in responses)
    assert len({response.content for response in responses}) == 1
