// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useDailySeed, useSeeded } from "./react.ts";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("keeps a generated value across renders and starts a fresh stream for a new seed", () => {
  const first = vi.fn((draw: () => number) => ({ value: draw() }));
  const later = vi.fn((draw: () => number) => ({ value: draw() }));
  const { result, rerender } = renderHook(({ seed, make }) => useSeeded(seed, make), {
    initialProps: { seed: 42, make: first },
  });
  const value = result.current;
  expect(value).toEqual({ value: 0.6011037519201636 });

  rerender({ seed: 42, make: later });
  expect(result.current).toBe(value);
  expect(first).toHaveBeenCalledTimes(1);
  expect(later).not.toHaveBeenCalled();

  rerender({ seed: 43, make: later });
  expect(result.current).toEqual({ value: 0.9998110907617956 });
  expect(later).toHaveBeenCalledTimes(1);
  rerender({ seed: 42, make: later });
  expect(result.current).toEqual(value);
});

it("renders once for a seed that is NaN", () => {
  const { result, rerender } = renderHook(() => useSeeded(Number.NaN, (draw) => draw()));
  rerender();
  expect(result.current).toBe(0.26642920868471265);
});

it("finds the new day within a minute after the clock has jumped, as after a sleep", () => {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
  vi.setSystemTime(new Date("2026-10-01T15:00:00Z"));
  const { result } = renderHook(() => useDailySeed());
  // The time of day moves on and the timers do not, which is what a sleeping machine does.
  vi.setSystemTime(new Date("2026-10-02T07:00:00Z"));
  act(() => vi.advanceTimersByTime(60_000));
  expect(result.current.day).toBe("2026-10-02");
});

it("updates at midnight in the chosen zone and cancels the next timer on unmount", () => {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
  vi.setSystemTime(new Date("2026-10-01T03:59:59.950Z"));
  const { result, unmount } = renderHook(() => useDailySeed("America/Toronto"));
  expect(result.current).toEqual({ day: "2026-09-30", seed: 20260930 });

  act(() => vi.advanceTimersByTime(49));
  expect(result.current.day).toBe("2026-09-30");
  act(() => vi.advanceTimersByTime(51));
  expect(result.current).toEqual({ day: "2026-10-01", seed: 20261001 });
  expect(vi.getTimerCount()).toBe(1);

  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it("recomputes when a mounted hook changes time zones and defaults to UTC", () => {
  vi.useFakeTimers({ toFake: ["Date", "setTimeout", "clearTimeout"] });
  vi.setSystemTime(new Date("2026-10-01T03:30:00Z"));
  const { result, rerender } = renderHook((zone?: string) => useDailySeed(zone), {
    initialProps: "America/Toronto" as string | undefined,
  });
  expect(result.current.day).toBe("2026-09-30");

  rerender(undefined);
  expect(result.current).toEqual({ day: "2026-10-01", seed: 20261001 });
  expect(vi.getTimerCount()).toBe(1);
});
