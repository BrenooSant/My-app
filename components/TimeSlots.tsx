import { Text, View } from "react-native";
import { TimeSection } from "./TimeSection";

interface Props {
  onSelectTime: (time: string) => void;
  bookedTimes: string[];
}

export function TimeSlots({ onSelectTime, bookedTimes }: Props) {
  return (
    <View className="mt-8">
      <Text className="text-lg font-semibold border-t py-4 border-zinc-200 ">
        Que horas{"\n"}
        vamos <Text className="text-[#0F3B69]">jogar hoje?</Text>
      </Text>

      <TimeSection
        title="Manhã"
        times={["07:00","08:00", "09:00", "10:00", "11:00"]}
        bookedTimes={bookedTimes}
        onSelect={onSelectTime}
      />

      <TimeSection
        title="Tarde"
        times={["13:00", "14:00", "15:00", "16:00", "17:00"]}
        bookedTimes={bookedTimes}
        onSelect={onSelectTime}
      />

      <TimeSection
        title="Noite"
        times={["18:00", "19:00", "20:00", "21:00", "22:00"]}
        bookedTimes={bookedTimes}
        onSelect={onSelectTime}
      />
    </View>
  );
}