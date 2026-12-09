import { describe, expect, it } from "vitest";

import { monetizationSchema } from "../monetization";
import { phoneApps } from "./data";
import { phoneAppSchema, storeListingSchema, storeSchema } from "./schema";

describe("storeSchema", () => {
  it("accepts every known store", () => {
    for (const store of storeSchema.options) {
      expect(() => storeSchema.parse(store)).not.toThrow();
    }
  });

  it("rejects an unknown store", () => {
    expect(() => storeSchema.parse("aptoide")).toThrow(/invalid_value/);
  });
});

describe("monetizationSchema", () => {
  it("accepts every known monetization model", () => {
    for (const monetization of monetizationSchema.options) {
      expect(() => monetizationSchema.parse(monetization)).not.toThrow();
    }
  });

  it("rejects an unknown monetization model", () => {
    expect(() => monetizationSchema.parse("donationware")).toThrow(/invalid_value/);
  });
});

describe("storeListingSchema", () => {
  it("accepts a null id", () => {
    expect(() => storeListingSchema.parse({ store: "app_store", id: null })).not.toThrow();
  });

  it("accepts a defined id", () => {
    expect(() => storeListingSchema.parse({ store: "play_store", id: "com.example.app" })).not.toThrow();
  });

  it("rejects a missing store", () => {
    expect(() => storeListingSchema.parse({ id: null })).toThrow(/invalid_value/);
  });

  it("rejects an unknown store", () => {
    expect(() => storeListingSchema.parse({ store: "aptoide", id: null })).toThrow(/invalid_value/);
  });

  it("rejects a non-string id", () => {
    expect(() => storeListingSchema.parse({ store: "sideload", id: 42 })).toThrow(/invalid_type/);
  });
});

describe("phoneAppSchema", () => {
  it("accepts every entry in the database", () => {
    for (const app of phoneApps) {
      expect(() => phoneAppSchema.parse(app)).not.toThrow();
    }
  });

  it("rejects entries with missing required fields", () => {
    expect(() => phoneAppSchema.parse({ name: "Incomplete" })).toThrow(/invalid_type/);
  });

  it("rejects entries with a missing monetization model", () => {
    expect(() => phoneAppSchema.parse({ name: "Incomplete", description: "", stores: [] })).toThrow(/invalid_value/);
  });

  it("accepts empty strings and null store values", () => {
    expect(() =>
      phoneAppSchema.parse({
        name: "",
        description: "",
        monetization: "free",
        tags: [],
        stores: [
          { store: "app_store", id: null },
          { store: "sideload", id: "" },
        ],
      }),
    ).not.toThrow();
  });

  it("accepts a list of tags", () => {
    expect(() =>
      phoneAppSchema.parse({
        name: "Mihon",
        description: "",
        monetization: "free",
        tags: ["manga", "open source"],
        stores: [],
      }),
    ).not.toThrow();
  });

  it("rejects a missing tags field", () => {
    expect(() =>
      phoneAppSchema.parse({
        name: "Mihon",
        description: "",
        monetization: "free",
        stores: [],
      }),
    ).toThrow(/invalid_type/);
  });

  it("rejects tags that are not an array of strings", () => {
    expect(() =>
      phoneAppSchema.parse({
        name: "Mihon",
        description: "",
        monetization: "free",
        tags: "manga",
        stores: [],
      }),
    ).toThrow(/invalid_type/);
    expect(() =>
      phoneAppSchema.parse({
        name: "Mihon",
        description: "",
        monetization: "free",
        tags: ["manga", 42],
        stores: [],
      }),
    ).toThrow(/invalid_type/);
  });
});
