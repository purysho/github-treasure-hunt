import { describe, expect, it } from "vitest";

import { buildFilterSummary } from "./filterSummary.js";

describe("buildFilterSummary", () => {
  it("returns no summary when every filter is inactive", () => {
    expect(buildFilterSummary()).toBe("");
    expect(
      buildFilterSummary({
        category: "",
        starBand: "",
        text: "  ",
        thirtyMin: false,
      }),
    ).toBe("");
  });

  it("describes each active filter in a readable order", () => {
    expect(
      buildFilterSummary({
        category: "climate",
        starBand: "<100",
        text: "  solar   energy ",
        thirtyMin: true,
      }),
    ).toBe(
      "Search: solar energy · Climate · Under 100 stars · " +
        "30-minute project recipe",
    );
  });

  it("supports a single active filter", () => {
    expect(buildFilterSummary({ category: "machine-learning" })).toBe(
      "Machine Learning",
    );
    expect(buildFilterSummary({ starBand: "100..500" })).toBe("100–500 stars");
    expect(buildFilterSummary({ thirtyMin: true })).toBe(
      "30-minute project recipe",
    );
  });
});
