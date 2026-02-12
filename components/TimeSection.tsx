import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface TimeSectionProps {
  title: string;
  times: string[];
  onSelect?: (time: string) => void;
}

export function TimeSection({ title, times, onSelect }: TimeSectionProps) {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  function handleSelect(time: string) {
    setSelectedTime(time);
    onSelect?.(time);
  }

  return (
    <View className="mt-6">
      
      {/* TÍTULO CAPSULA */}
      <View className="mb-3 self-start bg-[#0F3B69] px-4 py-1 rounded-full">
        <Text className="text-white font-semibold text-sm">
          {title}
        </Text>
      </View>

      <ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  className="flex-row"
>
  {times.map((hour) => {
    const isSelected = selectedTime === hour;

    return (
      <TouchableOpacity
        key={hour}
        onPress={() => handleSelect(hour)}
        className={`mr-3 px-5 py-3 rounded-xl ${
          isSelected
            ? "bg-[#0F3B69]"
            : "border border-zinc-300 bg-white"
        }`}
      >
        <Text
          className={`font-medium ${
            isSelected ? "text-white" : "text-black"
          }`}
        >
          {hour}
        </Text>
      </TouchableOpacity>
    );
  })}
</ScrollView>

    </View>
  );
}