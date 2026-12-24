import { describe, it, expect } from "vitest";
import { listPrice, MANAGERS, getManager } from "@/lib/offer";

describe("offer list price (calculator tariffs, 20s spot)", () => {
  it("2 stations, 10 spots, 30 days at 1.5 ₽/s", () => {
    expect(listPrice(2, 10, 30)).toBe(18000);
  });
  it("6 stations at 1.1 ₽/s", () => {
    expect(listPrice(6, 5, 15)).toBe(9900);
  });
  it("15 spots gets 5% discount", () => {
    expect(listPrice(1, 15, 30)).toBe(12825);
  });
});

describe("offer manager contacts", () => {
  it("offers all four managers", () => {
    expect(MANAGERS.map((manager) => manager.name)).toEqual([
      "Галина Александровна", "Надежда", "Иван", "Алексей",
    ]);
  });

  it("uses Ivan's contacts when Ivan is selected", () => {
    expect(getManager("ivan")).toEqual({
      id: "ivan", name: "Иван", phone: "+7 906 825 98 65", email: "777evsikov777@mail.ru",
    });
  });

  it("uses Alexey's contacts when Alexey is selected", () => {
    expect(getManager("alexey")).toEqual({
      id: "alexey", name: "Алексей", phone: "+7 922 044 66 44", email: "a.khlistunov@gmail.com",
    });
  });

  it("preserves Galina for previously shared offers without a manager", () => {
    expect(getManager()).toEqual(MANAGERS[0]);
  });
});
