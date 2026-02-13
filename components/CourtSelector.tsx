import { SportFilter } from "@/components/SportsFilter";
import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Court {
  id: string;
  name: string;
  image_url: string;
  sports: string[];  // ← coluna do banco
}

interface CourtSelectorProps {
  courts: Court[];
  selectedCourtId?: string;
  onSelect: (court: Court) => void;
}

const SPORT_OPTIONS = ["Vôlei", "Beach Tennis", "Futvôlei"];

export function CourtSelector({
  courts,
  selectedCourtId,
  onSelect,
}: CourtSelectorProps) {
  const [selectedSport, setSelectedSport] =
    useState<string>("Vôlei");

  // 🔥 Filtro funcionando corretamente
  const filteredCourts = courts.filter((court) =>
  Array.isArray(court.sports) &&
  court.sports.includes(selectedSport)
);

  return (
    <View className="mt-8">
      {/* TÍTULO */}
      <View className="px-2">
        <Text className="text-2xl font-bold text-black">
          Onde{"\n"}
          vamos <Text className="text-[#0F3B69]">jogar?</Text>
        </Text>

        <Text className="text-zinc-400 mt-1">
          Selecione sua quadra e seu esporte
        </Text>

        <SportFilter
          sports={SPORT_OPTIONS}
          selectedSport={selectedSport}
          onSelect={(sport) => {
            setSelectedSport(sport);
          }}
        />
      </View>

      {/* LISTA DE QUADRAS FILTRADAS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-6"
        contentContainerStyle={{ paddingHorizontal: 2 }}
      >
        {filteredCourts.map((court) => {
          const isSelected =
            court.id === selectedCourtId;

          return (
            <TouchableOpacity
              key={court.id}
              onPress={() => onSelect(court)}
              activeOpacity={0.8}
              className="mr-4 items-center"
              >
              <View
                className={`rounded-2xl overflow-hidden ${
                  isSelected
                    ? "border-4 border-[#0F3B69]"
                    : ""
                }`}
              >
                <Image
                  source={{ uri: court.image_url }}
                  className="w-56 h-56"
                  resizeMode="cover"
                />
              </View>

              <Text className="mt-3 text-xl font-medium text-black ">
                {court.name}
              </Text>
            </TouchableOpacity>
            
          );
        })}
      </ScrollView>
    </View>
  );
}