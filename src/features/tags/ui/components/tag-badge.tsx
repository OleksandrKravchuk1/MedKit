import { Text, View } from "react-native";

import type { Tag } from "@/db/schema";

import { readableTextColor } from "../../utils/tag-color";

/** Read-only colored tag pill. */
export function TagBadge({ tag }: { tag: Pick<Tag, "name" | "color"> }) {
  return (
    <View
      className="rounded-full px-2.5 py-1"
      style={{ backgroundColor: tag.color }}
    >
      <Text
        className="text-xs font-medium"
        style={{ color: readableTextColor(tag.color) }}
      >
        {tag.name}
      </Text>
    </View>
  );
}
