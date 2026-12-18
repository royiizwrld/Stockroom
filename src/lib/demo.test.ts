import { beforeEach, describe, expect, it } from "vitest";
import { DEMO_CONVERSIONS, endDemo, isDemo, loadDemoState, makeDemoState, saveDemoState, startDemo } from "./demo";
import { getStatus } from "./inventory";
import { getCurrency, loadCurrency, setCurrency } from "./currency";

describe("Guest sample workspace", () => {
  beforeEach(() => { sessionStorage.clear(); localStorage.clear(); });
  it("contains ten items across categories with low and out-of-stock warnings", () => {
    const state = makeDemoState();
    expect(state.items).toHaveLength(10);
    expect(state.categories).toEqual(expect.arrayContaining(["Tech Accessories", "Office Supplies"]));
    expect(state.items.filter((i) => getStatus(i) === "low")).toHaveLength(3);
    expect(state.items.filter((i) => getStatus(i) === "out")).toHaveLength(2);
    expect(new Set(state.items.map((i) => i.sku)).size).toBe(10);
  });
  it("includes three received sample purchase orders with consistent stock history", () => {
    const state = makeDemoState();
    expect(new Set(state.movements.filter((m) => m.reason === "Purchase").map((m) => m.note)).size).toBe(3);
    for (const item of state.items) {
      const moves = state.movements.filter((m) => m.itemId === item.id).sort((a, b) => a.date.localeCompare(b.date));
      if (moves.length) expect(moves.at(-1)?.resultingQty).toBe(item.quantity);
      expect(moves.every((m) => m.resultingQty >= 0)).toBe(true);
    }
  });
  it("sample currency prices equal the advertised conversions", () => {
    const state = makeDemoState();
    for (const fx of DEMO_CONVERSIONS) {
      expect(state.items.find((i) => i.sku === fx.sku)?.unitPrice).toBe(Math.round(fx.amount * fx.rate * 100) / 100);
    }
  });
  it("keeps edits in this session without changing account inventory or supplier details", () => {
    localStorage.setItem("stockroom:supplier", "real supplier");
    localStorage.setItem("inventory-logger:v1", "real inventory");
    startDemo();
    expect(isDemo()).toBe(true);
    const state = loadDemoState();
    const item = state.items[0]!;
    item.quantity = 99;
    saveDemoState(state);
    expect(loadDemoState().items[0]?.quantity).toBe(99);
    expect(localStorage.getItem("inventory-logger:v1")).toBe("real inventory");
    expect(localStorage.getItem("stockroom:supplier")).toBe("real supplier");
    startDemo();
    expect(loadDemoState().items[0]?.quantity).toBe(3);
    endDemo();
    expect(isDemo()).toBe(false);
    expect(sessionStorage.getItem("stockroom:demo-data")).toBeNull();
  });
  it("keeps demo currency choices separate from the account's device currency", () => {
    setCurrency("EUR");
    startDemo(); loadCurrency();
    expect(getCurrency()).toBe("KES");
    setCurrency("USD");
    expect(localStorage.getItem("stockroom:currency")).toBe("EUR");
    expect(sessionStorage.getItem("stockroom:demo-currency")).toBe("USD");
    endDemo(); loadCurrency();
    expect(getCurrency()).toBe("EUR");
  });
});