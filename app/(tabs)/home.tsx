import { CourtCard } from "@/components/layout_quadra";
import { SearchInput } from "@/components/SearchInput";
import { supabase } from "@/lib/supabase";
import type { Court } from "@/types/court";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Home() {
  const [courts, setCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCourts();
  }, []);

  async function fetchCourts() {
    const { data, error } = await supabase
      .from("courts")
      .select("*");

    console.log("DATA:", data);
    console.log("ERROR:", error);

    if (!error) setCourts(data || []);
    setLoading(false);
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
  <SafeAreaView className="flex-1 bg-white">
    
    <View className="mt-10 px-4">
      <Text className="text-[20px] font-semibold text-zinc-900 leading-[38px] mt-2">
        Eai bora{"\n"}
        <Text className="bg-[#1E3A5F] text-white px-2 py-1 rounded-md">
          marcar o play de hoje ?
        </Text>
      </Text>
    </View>
    <SearchInput
      value={search}
      onChangeText={setSearch}
    />

    <FlatList
      data={courts}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{
        paddingHorizontal: 24,
        paddingTop: 10,
        paddingBottom: 140,
      }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <CourtCard court={item} />}
    />
    
  </SafeAreaView>
)}