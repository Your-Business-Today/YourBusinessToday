import { describe, expect, it } from "vitest";
import {
  compactMoneyOf,
  profitMoneyOf,
  profitToneOf,
  shareOf,
  signedMoneyOf,
} from "./profitDisplay";

describe("how profit figures read", () => {
  it("writes money to the penny, and shortened for a tile", () => {
    expect(profitMoneyOf(12_450)).toBe("£12,450.00");
    expect(compactMoneyOf(1_250_000)).toBe("£1.25m");
    expect(compactMoneyOf(45_000)).toBe("£45k");
    expect(compactMoneyOf(4_500)).toBe("£4.5k");
    expect(compactMoneyOf(-450)).toBe("-£450");
  });

  it("shows a sign, and a dash at nothing", () => {
    expect(signedMoneyOf(1_200)).toBe("+£1,200");
    expect(signedMoneyOf(-300)).toBe("-£300");
    expect(signedMoneyOf(0)).toBe("—");
  });

  it("reads shares to one place and tones by sign", () => {
    expect(shareOf(0.125)).toBe("12.5%");
    expect(profitToneOf(0)).toBe("muted");
    expect(profitToneOf(-1)).toBe("negative");
  });
});
