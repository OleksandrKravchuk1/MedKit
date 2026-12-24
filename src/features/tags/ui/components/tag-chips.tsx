import { ScrollView, View } from "react-native";

import { Chip } from "@/components/ui/chip";
import type { Tag } from "@/db/schema";
import { toggleId } from "@/lib/toggle-id";

type TagChipsProps = {
  tags: Tag[];
  selectedIds: number[];
  onChange: (ids: number[]) => void;
  /** Single scrollable row (list filter) instead of wrapping (form). */
  horizontal?: boolean;
  disabled?: boolean;
};

/** Multi-select tag chips. */
export function TagChips({
  tags,
  selectedIds,
  onChange,
  horizontal = false,
  disabled = false,
}: TagChipsProps) {
  const chips = tags.map((tag) => (
    <Chip
      key={tag.id}
      label={tag.name}
      color={tag.color}
      selected={selectedIds.includes(tag.id)}
      onPress={() => onChange(toggleId(selectedIds, tag.id))}
      disabled={disabled}
    />
  ));

  if (horizontal) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-2 px-4 py-[8px]"
        keyboardShouldPersistTaps="handled"
      >
        {chips}
      </ScrollView>
    );
  }

  // 8px of padding, taken back by the margin: room for the chips' 48dp touch target without extra spacing.
  return (
    <View className="-my-[8px] flex-row flex-wrap gap-2 py-[8px]">{chips}</View>
  );
}
