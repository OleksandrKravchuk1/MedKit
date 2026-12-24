import { z } from "zod";

import { TAG_NAME_MAX_LENGTH } from "@/constants/tags";
import { msg } from "@/i18n/msg";

import { normalizeTagColor } from "../utils/tag-color";

export const tagFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, msg("validation.nameRequired"))
    .max(TAG_NAME_MAX_LENGTH, msg("validation.tooLong")),
  color: z.string().transform((text, ctx) => {
    const color = normalizeTagColor(text);
    if (color) return color;
    ctx.addIssue({ code: "custom", message: msg("validation.invalidColor") });
    return z.NEVER;
  }),
});
