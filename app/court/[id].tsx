import { supabase } from "@/lib/supabase";
import type { Court } from "@/types/court";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from "react-native";

export default function CourtDetails() {
  const { id } = useLocalSearchParams();
  const [court, setCourt] = useState<Court | null>(null);
  const [loading, setLoading] = useState(true);

  async function fetchCourt() {
    const { data, error } = await supabase
      .from("courts")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.log(error);
    } else {
      setCourt(data);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchCourt();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (!court) {
    return <Text>Quadra não encontrada</Text>;
  }

  return (
    <View className="flex-1 bg-white">
      {/* IMAGEM GRANDE */}
      <Image
        source={{ uri: court.image_url }}
        className="w-full h-72"
        resizeMode="cover"
      />
      <View className="mt-4 flex-row items-center">
                    <TouchableOpacity
                        className="h-9 w-9 items-center justify-center rounded-full bg-[#0b2c63]"
                        onPress={() => router.back()}>
                        <Ionicons name="chevron-back" size={20} color="#fff" />
                    </TouchableOpacity>
                </View>

      {/* INFORMAÇÕES */}
      <View className="p-6">
        <Text className="text-2xl font-bold">
          {court.name}
        </Text>

        <Text className="text-zinc-500 mt-2">
          {court.location}
        </Text>

        <Text className="text-lg font-semibold mt-4 text-[#0F3B69]">
          R${court.price}
        </Text>
      </View>
    </View>
  );
}