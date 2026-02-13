import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface DayItem {
  label: string;
  date: string;
  fullDate: Date;
}

interface WeekCalendarProps {
  onSelect?: (date: Date) => void;
}

export function WeekCalendar({ onSelect }: WeekCalendarProps) {
  const [days, setDays] = useState<DayItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [currentMonthLabel, setCurrentMonthLabel] = useState("");

  useEffect(() => {
    generateWeek();
  }, []);

 function generateWeek() {
  const today = new Date();
  const week: DayItem[] = [];

  for (let i = 0; i < 7; i++) {
    const nextDate = new Date();
    nextDate.setDate(today.getDate() + i);

    const dayLabel = nextDate
      .toLocaleDateString("pt-BR", { weekday: "short" })
      .charAt(0)
      .toUpperCase();

    week.push({
      label: dayLabel,
      date: String(nextDate.getDate()),
      fullDate: nextDate,
    });
  }

  setDays(week);

  // 👇 NOVO: já define o primeiro dia como selecionado
  onSelect?.(week[0].fullDate);

  const monthLabel = week[0].fullDate.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  setCurrentMonthLabel(
    monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)
  );
}

  function handleSelect(index: number) {
    setSelectedIndex(index);
    onSelect?.(days[index].fullDate);
  }

  return (
    <View className="mt-8">
      
      {/* DIAS DA SEMANA */}
      <View className="flex-row">
        {days.map((item, index) => (
          <View key={index} className="flex-1 items-center">
            <Text className="text-zinc-500 font-semibold">
              {item.label}
            </Text>
          </View>
        ))}
      </View>

      {/* DATAS */}
      <View className="flex-row mt-3">
        {days.map((item, index) => {
          const isSelected = index === selectedIndex;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleSelect(index)}
              className="flex-1 items-center"
            >
              <View
                className={`h-12 w-12 items-center justify-center rounded-2xl ${
                  isSelected ? "bg-[#0F3B69]" : "bg-white"
                }`}
              >
                <Text
                  className={`font-semibold ${
                    isSelected ? "text-white" : "text-black"
                  }`}
                >
                  {item.date}
                </Text>
              </View>
            </TouchableOpacity>
            
          );
        })}
        </View>

        <View className="mt-4 w-full">
        <Text className="text-right text-zinc-500 font-semibold mr-2 flex-row items-center py-2 border-b border-zinc-200">
            {currentMonthLabel}
        </Text>
        </View>
        
    </View>
  );
}
