import { supabase } from "@/lib/supabase";
import { router } from "expo-router";
import { Pencil, Settings } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Perfil() {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // 🔥 Estados originais (para cancelar edição)
  const [originalName, setOriginalName] = useState("");
  const [originalEmail, setOriginalEmail] = useState("");
  const [originalPhone, setOriginalPhone] = useState("");

  const [userId, setUserId] = useState<string | null>(null);

  /* ===============================
     🔐 Verifica sessão
  =============================== */
  useEffect(() => {
    async function checkSession() {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/LoginScreen");
      }
    }

    checkSession();
  }, []);

  /* ===============================
     👤 Carregar perfil
  =============================== */
  useEffect(() => {
    async function loadProfile() {
      try {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          setLoading(false);
          return;
        }

        setUserId(user.id);
        setEmail(user.email ?? "");

        const { data: profile, error } = await supabase
          .from("profiles")
          .select("full_name, phone")
          .eq("id", user.id)
          .single();

        if (error) {
          console.log("Erro profile:", error);
        }

        if (profile) {
          const loadedName = profile.full_name ?? "";
          const loadedPhone = profile.phone ?? "";

          setName(loadedName);
          setPhone(loadedPhone);

          // 🔥 salvar valores originais
          setOriginalName(loadedName);
          setOriginalPhone(loadedPhone);
          setOriginalEmail(user.email ?? "");
        }
      } catch (err) {
        console.log("Erro ao carregar perfil:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  /* ===============================
     💾 Salvar alterações
  =============================== */
  async function handleSave() {
    if (!userId) return;

    setLoading(true);

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: name,
        phone,
      })
      .eq("id", userId);

    if (error) {
      console.log(error);
      setLoading(false);
      return;
    }

    // Atualizar email no auth se mudou
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.email !== email) {
      await supabase.auth.updateUser({ email });
    }

    // Atualizar originais
    setOriginalName(name);
    setOriginalPhone(phone);
    setOriginalEmail(email);

    setLoading(false);
    setIsEditing(false);
  }

  /* ===============================
     ❌ Cancelar edição
  =============================== */
  function handleCancel() {
    setName(originalName);
    setPhone(originalPhone);
    setEmail(originalEmail);
    setIsEditing(false);
  }

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100">

  {/* Header */}
<View className="h-56 bg-blue-900 rounded-b-[40px] relative">

  <View className="absolute top-20 right-8 items-center gap-3">

    {/* Pencil */}
    <TouchableOpacity
      onPress={() => setIsEditing(!isEditing)}
      className="bg-white p-3 rounded-full"
    >
      <Pencil size={22} color="#0F3B69" />
    </TouchableOpacity>

    {/* Settings */}
    <TouchableOpacity
      onPress={() => console.log("Settings")}
      className="bg-white p-3 rounded-full"
    >
      <Settings size={22} color="#0F3B69" />
    </TouchableOpacity>

  </View>

</View>

  
  {/* Avatar */}
  <View className="absolute top-40 left-0 right-0 items-center">
    <View className="w-32 h-32 rounded-full bg-white items-center justify-center shadow-xl">
      <Image
        source={require("../../assets/images/fut.png")}
        className="w-24 h-24"
        resizeMode="contain"
      />
    </View>
    <TouchableOpacity className="mt-3">
      <Text className="text-gray-600 text-sm">Trocar imagem</Text>
    </TouchableOpacity>
  </View>

  <ScrollView
    contentContainerStyle={{ paddingTop: 140 }}
    className="px-6"
  >
        {/* Nome */}
        <Text className="text-sm font-semibold mb-2">Nome</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          editable={isEditing}
          className={`border rounded-xl px-4 py-3 mb-5 ${
            isEditing
              ? "bg-white border-gray-300"
              : "bg-gray-200 border-gray-200 text-gray-500"
          }`}
        />

        {/* Email */}
        <Text className="text-sm font-semibold mb-2">Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          editable={isEditing}
          keyboardType="email-address"
          className={`border rounded-xl px-4 py-3 mb-5 ${
            isEditing
              ? "bg-white border-gray-300"
              : "bg-gray-200 border-gray-200 text-gray-500"
          }`}
        />

        {/* Celular */}
        <Text className="text-sm font-semibold mb-2">
          Número de celular
        </Text>
        <TextInput
          value={phone}
          onChangeText={setPhone}
          editable={isEditing}
          keyboardType="phone-pad"
          className={`border rounded-xl px-4 py-3 mb-8 ${
            isEditing
              ? "bg-white border-gray-300"
              : "bg-gray-200 border-gray-200 text-gray-500"
          }`}
        />

        {/* Botões */}
        {isEditing && (
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={handleCancel}
              className="flex-1 bg-gray-300 py-4 rounded-2xl items-center"
            >
              <Text className="font-semibold text-base text-gray-700">
                Cancelar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSave}
              className="flex-1 bg-blue-900 py-4 rounded-2xl items-center"
            >
              <Text className="text-white font-semibold text-base">
                Salvar
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}