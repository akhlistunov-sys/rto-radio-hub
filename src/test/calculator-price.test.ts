import { describe, expect, it } from "vitest";
import { calculatorAirPrice, isPrimeSlot } from "@/lib/offer";

describe("approved prime-time tariff", () => {
  it.each(["07", "08", "09", "12", "13", "16", "17", "18"])("charges 15%% for prime slot %s", (id) => {
    expect(calculatorAirPrice(1, [id], 30, 20).finalPrice).toBe(1035);
  });
  it.each(["06", "10", "11", "14", "15", "19", "20"])("keeps ordinary slot %s at base price", (id) => {
    expect(isPrimeSlot(id)).toBe(false);
    expect(calculatorAirPrice(1, [id], 30, 20).finalPrice).toBe(900);
  });
  it("charges only the prime part of a mixed schedule", () => {
    expect(calculatorAirPrice(1, ["07", "10"], 30, 20)).toMatchObject({ primeSurcharge: 135, finalPrice: 1935 });
  });
  it("waives prime surcharge and applies 5% for all 15 slots", () => {
    const slots = Array.from({ length: 15 }, (_, i) => String(i + 6).padStart(2, "0"));
    expect(calculatorAirPrice(6, slots, 30, 20)).toMatchObject({ premiumSlotsCount: 8, primeSurcharge: 0, finalPrice: 56430 });
  });
  it("does not give the full package bonus for 14 slots", () => {
    const slots = Array.from({ length: 14 }, (_, i) => String(i + 6).padStart(2, "0"));
    expect(calculatorAirPrice(6, slots, 30, 20)).toMatchObject({ isMaxCoverage: false, finalPrice: 60192 });
  });
  it("has zero cost with no station or no slot", () => {
    expect(calculatorAirPrice(0, ["07"], 30, 20).finalPrice).toBe(0);
    expect(calculatorAirPrice(6, [], 30, 20).finalPrice).toBe(0);
  });
});