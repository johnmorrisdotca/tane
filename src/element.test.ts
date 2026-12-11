// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { definePicker, type TanePickDetail, TanePicker } from "./element.ts";
import "./element-define.ts";

afterEach(() => document.body.replaceChildren());

it("registers the default picker and can register an independent host tag", () => {
  expect(customElements.get("tane-picker")).toBe(TanePicker);
  definePicker("host-picker");
  const host = customElements.get("host-picker");
  expect(host).not.toBe(TanePicker);
  expect(document.createElement("host-picker")).toBeInstanceOf(TanePicker);
  definePicker("host-picker");
  expect(customElements.get("host-picker")).toBe(host);
});

it("advances and resets a seeded selection and emits only independent copies of its indices", () => {
  const picker = new TanePicker();
  const onPick = vi.fn<(detail: TanePickDetail) => void>();
  picker.items = ["Ada", "Grace", "<em>Private</em>", "Barbara"];
  picker.seed = 42;
  picker.options = { onPick };
  const events: TanePickDetail[] = [];
  picker.addEventListener("tane-pick", (event) => {
    const detail = (event as CustomEvent<TanePickDetail>).detail;
    events.push(detail);
  });
  document.body.append(picker);

  const first = { seed: 42, mode: "pick", indices: [2], groups: [] };
  expect(picker.result).toEqual(first);
  expect(picker.selection).toEqual(["<em>Private</em>"]);
  expect(picker.querySelector("li")?.textContent).toBe("<em>Private</em>");
  expect(picker.querySelector("em")).toBeNull();
  expect(events).toEqual([first]);
  events[0]?.indices.push(0);
  expect(onPick).toHaveBeenCalledWith(first);
  expect(picker.result).toEqual(first);

  picker.querySelector("button")?.click();
  expect(picker.selection).toEqual(["Grace"]);
  expect(picker.pick()?.indices).toEqual([3]);
  picker.reset();
  expect(picker.result).toEqual(first);
});

it("uses host weights and a host stream, and lets a daily seed take priority", () => {
  const picker = new TanePicker();
  const random = vi.fn(() => 0.5);
  picker.options = { items: ["A", "B", "C"], weights: [0, 1, 0], random };
  document.body.append(picker);

  expect(picker.result).toEqual({ seed: null, mode: "pick", indices: [1], groups: [] });
  expect(random).toHaveBeenCalledTimes(1);
  picker.seed = 1;
  expect(picker.result?.seed).toBe(1);
  picker.seed = null;
  expect(picker.result?.seed).toBeNull();
  expect(random).toHaveBeenCalledTimes(2);

  picker.seed = 42;
  expect(picker.result?.seed).toBe(42);
  picker.daily = "2026-10-01";
  expect(picker.result?.seed).toBe(20261001);
  expect(picker.selection).toEqual(["B"]);
  expect(random).toHaveBeenCalledTimes(2);
});

it("renders balanced localized groups and restores the host's label and width", () => {
  const picker = new TanePicker();
  picker.items = ["A", "B", "C", "D"];
  picker.seed = 42;
  picker.mode = "groups";
  picker.groupCount = 2;
  picker.lang = "ja";
  picker.controls = false;
  picker.theme = "dark";
  picker.style.width = "75%";
  picker.size = "small";
  picker.setAttribute("aria-label", "Original label");
  picker.label = "組み分け";
  document.body.append(picker);

  expect(picker.selection).toEqual([
    ["A", "B"],
    ["D", "C"],
  ]);
  expect([...picker.querySelectorAll("h3")].map((heading) => heading.textContent)).toEqual(["グループ1", "グループ2"]);
  expect(picker.querySelector("button")?.hidden).toBe(true);
  expect(picker.style.colorScheme).toBe("dark");
  expect(picker.style.width).toBe("320px");
  expect(picker.getAttribute("role")).toBe("group");
  expect(picker.getAttribute("aria-label")).toBe("組み分け");

  picker.width = 2200;
  expect(picker.style.width).toBe("2000px");
  picker.width = null;
  picker.size = null;
  picker.label = null;
  expect(picker.style.width).toBe("75%");
  expect(picker.getAttribute("role")).toBeNull();
  expect(picker.getAttribute("aria-label")).toBe("Original label");
});

it("clears a stale result on invalid options and recovers after correction", () => {
  const picker = new TanePicker();
  const onError = vi.fn();
  picker.addEventListener("tane-error", onError);
  document.body.append(picker);
  expect(picker.selection).toHaveLength(1);

  picker.options = { weights: [5, 1] };
  expect(picker.result).toBeNull();
  expect(picker.selection).toEqual([]);
  expect(picker.querySelector('[role="status"]')?.textContent).toContain("Weights");
  expect(onError).toHaveBeenCalledWith(
    expect.objectContaining({ detail: { message: expect.stringContaining("Weights") } }),
  );

  picker.options = {};
  picker.mode = "shuffle";
  expect(picker.result?.mode).toBe("shuffle");
  expect(picker.selection).toEqual(["C", "A", "B"]);
});
