import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface Props {
  title: string;
  times: string[];
  bookedTimes: string[];
  onSelect: (time: string) => void;
}

export function TimeSection({
  title,
  times,
  bookedTimes,
  onSelect,
}: Props) {
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  function handleSelect(time: string) {
    if (bookedTimes.includes(time)) return; // segurança extra

    setSelectedTime(time);
    onSelect(time);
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
          const isBooked = bookedTimes.includes(hour);

          return (
            <TouchableOpacity
              key={hour}
              disabled={isBooked}
              onPress={() => handleSelect(hour)}
              className={`mr-3 px-5 py-3 rounded-xl ${
                isBooked
                  ? "bg-zinc-200"
                  : isSelected
                  ? "bg-[#0F3B69]"
                  : "border border-zinc-300 bg-white"
              }`}
            >
              <Text
                className={`font-medium ${
                  isBooked
                    ? "text-zinc-400"
                    : isSelected
                    ? "text-white"
                    : "text-black"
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