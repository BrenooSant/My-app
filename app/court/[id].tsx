import { TimeSlots } from "@/components/TimeSlots";
import { WeekCalendar } from "@/components/weekcalendar";
import { supabase } from "@/lib/supabase";
import type { Court } from "@/types/court";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function CourtDetails() {
  const { id } = useLocalSearchParams();
  const [court, setCourt] = useState<Court | null>(null);
  const [loading, setLoading] = useState(true);

  function openLocation() {
  if (!court?.location) return;

  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    court.location
  )}`;

  Linking.openURL(url);
}

  async function fetchCourt() {
    const { data, error } = await supabase
      .from("courts")
      .select("*")
      .eq("id", id)
      .single();

    if (!error) setCourt(data);

    setLoading(false);
  }

  useEffect(() => {
    fetchCourt();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!court) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Quadra não encontrada</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#F5F6F8]">
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* IMAGEM HEADER */}
        <View className="relative bg-[#F5F6F8]">
            <Image
            source={{ uri: court.image_url }}
            className="w-full h-60"
            resizeMode="cover"
            style={{
                borderBottomLeftRadius: 120,
            }}
            />

            <TouchableOpacity
                onPress={() => router.back()}
                className="absolute top-20 left-5 h-10 w-10 items-center justify-center rounded-full bg-blue-900/20"
            >
                <Ionicons name="chevron-back" size={22} color="#fff" />
            </TouchableOpacity>
            </View>

        {/* CARD PRINCIPAL SOBREPOSTO */}
        <View className=" bg-[#F5F6F8] px-6 pt-8 pb-16">
          
          {/* TÍTULO */}
          <Text className="text-2xl font-bold text-right">
            {court.name}
          </Text>

          <View className="mt-2 items-end">
            <TouchableOpacity
                onPress={openLocation}
                className="flex-row items-center gap-1"
            >
                <Text className="text-[#0F3B69] text-sm font-semibold">
                Ver minha localização
                </Text>
                <Ionicons name="map-outline" size={16} color="#0F3B69" />
            </TouchableOpacity>
            </View>

                <WeekCalendar
                onSelect={(date) => {
                    console.log("Data selecionada:", date);
                 }}
              />

          {/* ESPORTES */}
          <View className="mt-6 flex-row">
            {["vôlei", "Beach tennis", "Fut-vôlei"].map(
              (sport, index) => (
                <View
                  key={index}
                  className={`mr-3 px-4 py-2 rounded-full ${
                    index === 0
                      ? "bg-[#0F3B69]"
                      : "bg-zinc-100"
                  }`}
                >
                  <Text
                    className={`text-sm ${
                      index === 0
                        ? "text-white"
                        : "text-black"
                    }`}
                  >
                    {sport}
                  </Text>
                </View>
              )
            )}
          </View>

        <TimeSlots
        onSelectTime={(time) => {console.log("Horário selecionado:", time);}}
        />
        </View>
      </ScrollView>
    </View>
  );
}