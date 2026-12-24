import { toggleId } from "../toggle-id";

describe("toggleId", () => {
  it("appends an id that is not in the list", () => {
    expect(toggleId([1, 2], 3)).toEqual([1, 2, 3]);
  });

  it("removes an id that is already in the list", () => {
    expect(toggleId([1, 2, 3], 2)).toEqual([1, 3]);
  });

  it("does not change the given list", () => {
    const ids = [1];
    toggleId(ids, 2);
    expect(ids).toEqual([1]);
  });
});
