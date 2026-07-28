import { WatchedList } from "./watched-list.js";
import { describe, expect, it } from "vitest";

class NumberWatchedList extends WatchedList<number> {
  compareItems(a: number, b: number): boolean {
    return a === b;
  }
}

describe("WatchedList", () => {
  it("should be able to create a watched list with initial values", () => {
    const list = new NumberWatchedList([1, 2, 3]);
    console.assert(list.getItems().length === 3, "Should have 3 items");
  });
  it("should be able to add new items to list", () => {
    const list = new NumberWatchedList([1, 2, 3]);
    list.add(4);
    console.assert(list.getItems().length === 4);
    console.assert(list.getNewItems()[1] === 4);
  });
  it("should be able to remove items from list", () => {
    const list = new NumberWatchedList([1, 2, 3]);
    list.remove(2);
    console.assert(list.getItems().length === 3);
    console.assert(list.getRemovedItems()[1] === 2);
  });
  it("should be able to add an item even if it was removed before", () => {
    const list = new NumberWatchedList([1, 2, 3]);
    list.remove(2);
    expect(list.getRemovedItems().length).toBe(1);
    list.add(2);
    expect(list.getRemovedItems().length).toBe(0);
    expect(list.getNewItems().length).toBe(0);
  });

  it("should be able to update watched list", () => {
    const list = new NumberWatchedList([1, 2, 3]);
    list.update([1, 3, 5]);
    expect(list.getRemovedItems()).toStrictEqual([2]);
    expect(list.getNewItems()).toStrictEqual([5]);
  });
});
