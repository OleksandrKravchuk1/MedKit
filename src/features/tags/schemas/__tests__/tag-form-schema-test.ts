import { tagFormSchema } from "../tag-form-schema";

const parse = (color: string) =>
  tagFormSchema.safeParse({ name: "Pain", color });

describe("tagFormSchema", () => {
  it.each([
    ["#3b82f6", "#3B82F6"],
    [" 3B82F6 ", "#3B82F6"],
    ["#abc", "#AABBCC"],
  ])("stores the colour %s as %s", (typed, stored) => {
    expect(parse(typed).data?.color).toBe(stored);
  });

  it.each(["", "#12", "#GGGGGG"])(
    "rejects the incomplete or wrong colour code %s",
    (typed) => {
      const issues = parse(typed).error?.issues;

      expect(issues?.map((issue) => [issue.path, issue.message])).toEqual([
        [["color"], "validation.invalidColor"],
      ]);
    },
  );
});
