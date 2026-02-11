import { CourtCard } from "@/components/layout_quadra";
import { supabase } from "@/lib/supabase";
import type { Court } from "@/types/court";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const [courts, setCourts] = useState<Court[]>([]);
  const [loading, setLoading] = useState(true);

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
      <FlatList
  data={courts}
  keyExtractor={(item) => item.id}
  contentContainerStyle={{
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 140,
  }}
  showsVerticalScrollIndicator={false}
  renderItem={({ item }) => <CourtCard court={item} />}
/>
    </SafeAreaView>
  );
}