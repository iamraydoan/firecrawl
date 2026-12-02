import { describe, test, expect, vi } from "vitest";
import { crawl, startCrawl } from "../../../v2/methods/crawl";

function makeCrawlHttp() {
  const post = vi.fn(async () => ({
    status: 200,
    data: { success: true, id: "job-1", url: "https://api.firecrawl.dev/v2/crawl/job-1" },
  }));
  const get = vi.fn(async () => ({
    status: 200,
    data: { success: true, status: "completed", total: 0, completed: 0, data: [] },
  }));
  return {
    post,
    get,
    prepareHeaders: vi.fn(() => undefined),
  } as any;
}

describe("v2 crawl ignoreRobotsTxt serialization", () => {
  test("startCrawl sends ignoreRobotsTxt: true when set", async () => {
    const http = makeCrawlHttp();
    await startCrawl(http, {
      url: "https://example.com",
      ignoreRobotsTxt: true,
      limit: 100,
    });

    expect(http.post).toHaveBeenCalledWith(
      "/v2/crawl",
      expect.objectContaining({
        url: "https://example.com",
        ignoreRobotsTxt: true,
        limit: 100,
      }),
    );
  });

  test("startCrawl sends ignoreRobotsTxt: false when explicitly set to false", async () => {
    const http = makeCrawlHttp();
    await startCrawl(http, {
      url: "https://example.com",
      ignoreRobotsTxt: false,
    });

    expect(http.post).toHaveBeenCalledWith(
      "/v2/crawl",
      expect.objectContaining({
        url: "https://example.com",
        ignoreRobotsTxt: false,
      }),
    );
  });

  test("startCrawl omits ignoreRobotsTxt when not provided", async () => {
    const http = makeCrawlHttp();
    await startCrawl(http, {
      url: "https://example.com",
    });

    const [, payload] = http.post.mock.calls[0];
    expect(payload).not.toHaveProperty("ignoreRobotsTxt");
  });

  test("crawl forwards ignoreRobotsTxt: true to /v2/crawl", async () => {
    const http = makeCrawlHttp();
    await crawl(http, {
      url: "https://example.com",
      ignoreRobotsTxt: true,
      limit: 100,
    });

    expect(http.post).toHaveBeenCalledWith(
      "/v2/crawl",
      expect.objectContaining({
        url: "https://example.com",
        ignoreRobotsTxt: true,
        limit: 100,
      }),
    );
  });
});
