// Doluluk durumu hesabının testleri.
import { describe, expect, test } from "vitest";
import { getCapacityStatus } from "@/lib/capacity";

describe("doluluk durumu", () => {
  test("%80'in altı açık sayılır", () => {
    expect(getCapacityStatus(79, 100)).toEqual({
      percent: 79,
      remaining: 21,
      state: "open",
    });
  });

  test("%80 ve üstü az yer kaldı sayılır", () => {
    expect(getCapacityStatus(80, 100).state).toBe("low");
    expect(getCapacityStatus(99, 100).state).toBe("low");
  });

  test("kalan yer yoksa dolu sayılır", () => {
    expect(getCapacityStatus(20, 20)).toEqual({
      percent: 100,
      remaining: 0,
      state: "full",
    });
  });

  test("kayıt yoksa doluluk sıfırdır", () => {
    expect(getCapacityStatus(0, 20)).toEqual({
      percent: 0,
      remaining: 20,
      state: "open",
    });
  });

  test("kontenjan aşılmışsa veya sıfırsa hata vermez", () => {
    expect(getCapacityStatus(25, 20)).toEqual({
      percent: 100,
      remaining: 0,
      state: "full",
    });
    expect(getCapacityStatus(0, 0)).toEqual({
      percent: 100,
      remaining: 0,
      state: "full",
    });
  });
});
