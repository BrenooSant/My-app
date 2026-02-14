import { CourtCard } from "@/components/layout_quadra";
import { SearchInput } from "@/components/SearchInput";
import { supabase } from "@/lib/supabase";
import type { Court } from "@/types/court";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Home() {
  const [courts, setCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  async function fetchCourts(searchText: string = "") {
  setLoading(true);

  let query = supabase
    .from("courts")
    .select("*")
    .order("name", { ascending: true });

  if (searchText.trim() !== "") {
    query = query.ilike("name", `%${searchText}%`);
  }

  const { data, error } = await query;

  if (!error) {
    setCourts(data || []);
  } else {
    console.log("Erro ao buscar quadras:", error);
  }

  setLoading(false);
}

  useEffect(() => {
    fetchCourts("");
  }, []);

  useEffect(() => {
  const timeout = setTimeout(() => {
    fetchCourts(search);
  }, 500); // espera 500ms

  return () => clearTimeout(timeout);
}, [search]);

  return (
  <SafeAreaView className="flex-1 bg-gray-100">
    
    <View className="mt-6 px-4 ml-2">
      <Text className="text-[22px] font-semibold text-zinc-900 leading-[38px] ml-1 mt-2">
                Eai bora{"\n"}
                <Text className="bg-[#1E3A5F] text-white w-12 h-12rounded-md">
                  marcar o play de hoje?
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
    paddingTop: 4,
    paddingBottom: 140,
  }}
  showsVerticalScrollIndicator={false}
  ListEmptyComponent={
    loading ? (
      <ActivityIndicator size="large" style={{ marginTop: 40 }} />
    ) : (
      <Text className="text-center mt-10 text-zinc-400">
        Nenhuma quadra encontrada
      </Text>
    )
  }
  renderItem={({ item }) => <CourtCard court={item} />}
/>
    
  </SafeAreaView>
)}