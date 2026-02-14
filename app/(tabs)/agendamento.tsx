import { FilterOption } from "@/components/BookingFilter";
import { supabase } from "@/lib/supabase";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View
} from "react-native";

interface Booking {
  id: string;
  booking_date: string;
  booking_time: string;
  court_units: {
    name: string;
    price: number;
    image_url: string;
    sports: string[]; // ← ADICIONE ESTA LINHA
    courts: {
      name: string;
    };
  };
}

export default function Agendamento() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  
  const [filter, setFilter] = useState<FilterOption>("today");

 async function fetchBookings(isRefresh = false) {
  if (isRefresh) {
    setRefreshing(true);
  } else {
    setLoading(true);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    setLoading(false);
    setRefreshing(false);
    return;
  }

  const { data, error } = await supabase
    .from("bookings")
    .select(`
      id,
      booking_date,
      booking_time,
      court_units (
        name,
        price,
        image_url,
        sports,
        courts (
          name
        )
      )
    `)
    .eq("user_id", user.id)
    .order("booking_date", { ascending: true });

  if (!error && data) {
    setBookings(data as unknown as Booking[]);
  }

  setLoading(false);
  setRefreshing(false);
}

  useEffect(() => {
  fetchBookings();
}, []);

  useEffect(() => {
  async function checkSession() {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      router.replace("/LoginScreen");
    }
  }

  checkSession();
}, []);


  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-100 px-2">

      {/* HEADER */}
      <View className="mt-6 flex-row items-start justify-between ml-2">
        <Text className="text-[22px] font-semibold text-zinc-900 leading-[38px] ml-4 mt-2">
          Seus{"\n"}
          <Text className="bg-[#1E3A5F] text-white w-12 h-12rounded-md">
            agendamentos
          </Text>
        </Text>

        {/* FILTRO
        <BookingFilter
        value={filter}
        onChange={(value) => setFilter(value)}
        /> */}
        
      </View>
       
      {/* LISTA */}
      <FlatList
  data={bookings}
  keyExtractor={(item) => item.id}
  contentContainerStyle={{
    paddingTop: 20,
    flexGrow: bookings.length === 0 ? 1 : 0,
  }}
  refreshing={refreshing}
  onRefresh={() => fetchBookings(true)}
  ListEmptyComponent={
    !loading ? (
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-gray-500 text-base text-center mb-4">
          Você ainda não tem agendamentos
        </Text>

        <TouchableOpacity
          onPress={() => router.push("/home")}
          className="bg-[#1E3A5F] px-6 py-3 rounded-full"
        >
          <Text className="text-white font-semibold">
            Agendar agora
          </Text>
        </TouchableOpacity>
      </View>
    ) : null
  }
        renderItem={({ item }) => (
        <View className="bg-white rounded-2xl mb-3 mx-5 shadow-sm flex-row h-44 overflow-hidden">
    
    {/* CONTEÚDO ESQUERDA */}
    <View className="flex-1 p-4 justify-center">
      <Text className="text-lg font-bold">
        {item.court_units.courts.name}
      </Text>

      <Text className="text-zinc-600 mt-1">
        Quadra: {item.court_units.name}
      </Text>

      <Text className="text-zinc-600">
        Data: {new Date(item.booking_date).toLocaleDateString("pt-BR")}
      </Text>
      <Text className="text-zinc-600">
        Esporte: {item.court_units.sports[0] || "Não informado"}
      </Text>

      <Text className="text-zinc-600">
        Horário: {item.booking_time.slice(0, 5)}
      </Text>

      <Text className="text-[#1E3A5F] font-bold mt-2">
        R$ {item.court_units.price}
      </Text>
    </View>

    {/* IMAGEM DIREITA */}
    <Image
      source={{ uri: item.court_units.image_url }}
      className="w-32 h-full"
      resizeMode="cover"
    />
    
  </View>
)}
      />
    </SafeAreaView>
  );
}