import { ScrollView, Text, TouchableOpacity } from "react-native";

interface SportFilterProps {
  sports: string[];
  selectedSport?: string;
  onSelect: (sport: string) => void;
}

export function SportFilter({
  sports,
  selectedSport,
  onSelect,
}: SportFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="mt-6"
      contentContainerStyle={{ paddingHorizontal: 2 }}
    >
      {sports.map((sport) => {
        const isSelected = sport === selectedSport;

        return (
          <TouchableOpacity
            key={sport}
            onPress={() => onSelect(sport)}
            activeOpacity={0.8}
            className={`mr-4 px-6 py-2 rounded-full ${
              isSelected ? "bg-[#0F3B69]" : "bg-[#fafafa] border-[1px] border-zinc-200"
            }`}
          >
            <Text
              className={`text-sm font-medium ${
                isSelected ? "text-white" : "text-black"
              }`}
            >
              {sport}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}