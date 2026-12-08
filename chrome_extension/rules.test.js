import { describe, expect, it } from "vitest";
import { shorten } from "./rules.js";

describe("shorten", () => {
  it("shortens Amazon dp and gp/product URLs to https://amzn.com", () => {
    expect(
      shorten(
        "https://www.amazon.com/Some-Product-Name/dp/B08N5WRWNW/ref=sr_1_1?keywords=test",
      ),
    ).toBe("https://amzn.com/B08N5WRWNW");
    expect(shorten("https://www.amazon.com/gp/product/B08N5WRWNW?psc=1")).toBe(
      "https://amzn.com/B08N5WRWNW",
    );
  });

  it("shortens StackOverflow question URLs", () => {
    expect(
      shorten(
        "https://stackoverflow.com/questions/11227809/why-is-processing-a-sorted-array-faster",
      ),
    ).toBe("https://stackoverflow.com/q/11227809");
  });

  it("shortens YouTube watch URLs including video IDs with hyphens and strips youtu.be tracking params", () => {
    expect(
      shorten("https://www.youtube.com/watch?v=dQw4w9WgXcQ&ab_channel=Rick"),
    ).toBe("https://youtu.be/dQw4w9WgXcQ");
    expect(
      shorten(
        "https://www.youtube.com/watch?feature=shared&v=abc-DEF_123&t=10",
      ),
    ).toBe("https://youtu.be/abc-DEF_123");
    expect(shorten("https://youtu.be/abc-DEF_123?si=trackingToken123")).toBe(
      "https://youtu.be/abc-DEF_123",
    );
  });

  it("shortens Reddit comment thread URLs across www and old subdomains", () => {
    expect(
      shorten(
        "https://www.reddit.com/r/programming/comments/1a2b3c/some_post_title/",
      ),
    ).toBe("https://redd.it/1a2b3c");
    expect(
      shorten(
        "https://old.reddit.com/r/programming/comments/1a2b3c/some_post_title/",
      ),
    ).toBe("https://redd.it/1a2b3c");
  });

  it("shortens Instagram URLs to https://instagr.am and strips query params", () => {
    expect(
      shorten("https://www.instagram.com/p/C1234567890/?igsh=abcdef"),
    ).toBe("https://instagr.am/p/C1234567890/");
  });

  it("leaves unmatched URLs unchanged", () => {
    expect(shorten("https://peterklein.dev/posts/hello")).toBe(
      "https://peterklein.dev/posts/hello",
    );
  });
});
