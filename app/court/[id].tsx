import { BookingConfirmationModal } from "@/components/BookingConfirmationModal";
import { BookingSuccessModal } from "@/components/BookingSuccessModal";
import { CourtSelector } from "@/components/CourtSelector";
import { TimeSlots } from "@/components/TimeSlots";
import { WeekCalendar } from "@/components/weekcalendar";
import { supabase } from "@/lib/supabase";
import type { Court } from "@/types/court";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function CourtDetails() {
  const { id } = useLocalSearchParams();

  const [court, setCourt] = useState<Court | null>(null);
  const [units, setUnits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);

  const [selectedCourt, setSelectedCourt] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSport, setSelectedSport] = useState<string>("");
  const [isSuccessVisible, setIsSuccessVisible] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);

  // ===============================
  // OPEN LOCATION
  // ===============================
  function openLocation() {
    if (!court?.location) return;

    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      court.location
    )}`;

    Linking.openURL(url);
  }

  // ===============================
  // FETCH DATA
  // ===============================
  async function fetchCourt() {
    const { data, error } = await supabase
      .from("courts")
      .select("*")
      .eq("id", id)
      .single();

    if (!error) setCourt(data);
    setLoading(false);
  }

  async function fetchUnits() {
    if (!id) return;

    const { data, error } = await supabase
      .from("court_units")
      .select("*")
      .eq("court_id", id);

    if (!error && data) {
      setUnits(data);
    }
  }

  // ===============================
  // CREATE BOOKING
  // ===============================
  async function handleCreateBooking() {
  if (!selectedCourt || !selectedDate || !selectedTime) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const formattedDate = selectedDate
  .toLocaleDateString("sv-SE"); 

  const { error } = await supabase.from("bookings").insert({
    court_unit_id: selectedCourt.id,
    booking_date: formattedDate,
    booking_time: selectedTime,
    user_id: user?.id,
  });

  if (error) {
    if (error.code === "23505") {
      alert("Esse horário já foi reservado.");
    } else {
      alert("Erro ao criar reserva.");
    }
    return;
  }

  setIsModalVisible(false);
  setIsSuccessVisible(true);
}

async function fetchBookedTimes() {
  if (!selectedCourt || !selectedDate) return;

  const formattedDate = selectedDate.toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("bookings")
    .select("booking_time")
    .eq("court_unit_id", selectedCourt.id)
    .eq("booking_date", formattedDate);

  if (!error && data) {
    const times = data.map((item) =>
      item.booking_time.slice(0, 5) // 👈 CORREÇÃO AQUI
    );

    console.log("Horários reservados formatados:", times);

    setBookedTimes(times);
  }
}

  // ===============================
  // EFFECTS
  // ===============================
  useEffect(() => {
  fetchBookedTimes();
}, [selectedDate, selectedCourt]);

  useEffect(() => {
    if (!id) return;

    fetchCourt();
    fetchUnits();
  }, [id]);

  useEffect(() => {
  if (!selectedCourt || !selectedDate) return;

  const channel = supabase
    .channel("bookings-changes")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "bookings",
      },
      (payload) => {
        const newBooking = payload.new;

        const formattedDate = selectedDate.toLocaleDateString("sv-SE");

        if (
          newBooking.court_unit_id === selectedCourt.id &&
          newBooking.booking_date === formattedDate
        ) {
          setBookedTimes((prev) => [...prev, newBooking.booking_time]);
        }
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}, [selectedCourt, selectedDate]);
  // ===============================
  // LOADING
  // ===============================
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

  // ===============================
  // UI
  // ===============================
  return (
    <View className="flex-1 bg-[#F5F6F8]">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER IMAGE */}
        <View className="relative">
          <Image
            source={{ uri: court.image_url }}
            className="w-full h-60"
            resizeMode="cover"
            style={{ borderBottomLeftRadius: 120 }}
          />

          <TouchableOpacity
            onPress={() => router.back()}
            className="absolute top-20 left-5 h-10 w-10 items-center justify-center rounded-full bg-blue-900/20"
          >
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* CONTENT */}
        <View className="px-6 pt-8 pb-16">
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

          {/* CALENDAR */}
          <WeekCalendar onSelect={setSelectedDate} />

          {/* COURTS */}
          <CourtSelector
          courts={units}
          selectedCourtId={selectedCourt?.id}
          onSelect={setSelectedCourt}
          selectedSport={selectedSport}
          onSelectSport={setSelectedSport}
          />

          {/* TIME SLOTS */}
         <TimeSlots
          bookedTimes={bookedTimes}
          onSelectTime={(time) => {
            setSelectedTime(time);
            console.log(selectedDate, selectedCourt, time);

            if (selectedDate && selectedCourt) {
              setIsModalVisible(true);
            }
           }}
          />
        </View>
      </ScrollView>
           
         <BookingConfirmationModal
      visible={isModalVisible}
      onClose={() => setIsModalVisible(false)}
      onConfirm={handleCreateBooking}
      courtName={court.name}
      unitName={selectedCourt?.name}
      sport={selectedSport}
      date={
        selectedDate
          ? selectedDate.toLocaleDateString("pt-BR")
          : ""
      }
      time={selectedTime || ""}
      price={selectedCourt?.price || 0}
    />
    <BookingSuccessModal
  visible={isSuccessVisible}
  onClose={() => {
    setIsSuccessVisible(false);
    router.push("/agendamento"); // opcional
  }}
/>
    </View>
  );
}