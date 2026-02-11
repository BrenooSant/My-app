import { supabase } from "@/lib/supabase";
import { router } from "expo-router";
import { Pencil } from "lucide-react-native";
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

  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
  async function checkSession() {
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      router.replace("/LoginScreen");
      return;
    }
  }

  checkSession();
}, []);
  // 🔥 Carregar dados do usuário
  useEffect(() => {
  async function loadProfile() {
    try {
      const { data: session } = await supabase.auth.getSession();
      console.log("SESSION:", session);

      const { data: authData } = await supabase.auth.getUser();
      console.log("USER:", authData);

      if (!authData.user) {
        setLoading(false); // 🔥 IMPORTANTE
        return;
      }
      
      setUserId(authData.user.id);
      setEmail(authData.user.email ?? "");

      const { data: profile, error } = await supabase
      .from("profiles")
      .select("full_name, phone, email")
      .eq("id", authData.user.id)
      .single();

      console.log("AUTH ID:", authData.user.id);
      console.log("PROFILE:", profile);
      console.log("ERROR:", error);

      if (!error && profile) {
        setName(profile.full_name ?? "");
        setPhone(profile.phone ?? "");
        setEmail(profile.email ?? authData.user.email ?? "");
      }
      console.log("Auth:", authData.user);
      console.log("Profile:", profile);
      console.log("Error:", error);
    } catch (err) {
      console.log("Erro ao carregar perfil:", err);
      
    } finally {
      setLoading(false); // 🔥 GARANTE que sempre sai do loading
    }
  }

  loadProfile();
}, []);

  // 🔥 Salvar alterações
  async function handleSave() {
    if (!userId) return;

    setLoading(true);

    // Atualiza tabela profiles
    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        full_name: name,
        phone,
        email,
      })
      .eq("id", userId);

    if (profileError) {
      console.log(profileError);
      setLoading(false);
      return;
    }

    // Atualiza email no auth (se mudou)
    const { data: authData } = await supabase.auth.getUser();
    if (authData.user?.email !== email) {
      await supabase.auth.updateUser({ email });
    }

    setLoading(false);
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
      <View className="h-44 bg-blue-900" />

      {/* Avatar */}
      <View className="absolute top-24 left-0 right-0 items-center">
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

      <ScrollView contentContainerStyle={{ paddingTop: 100 }} className="px-6">
        {!isEditing && (
          <TouchableOpacity
            onPress={() => setIsEditing(true)}
            className="self-end bg-blue-900 p-2 rounded-full mb-6"
          >
            <Pencil size={18} color="#fff" />
          </TouchableOpacity>
        )}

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

        {isEditing && (
          <TouchableOpacity
            onPress={handleSave}
            className="bg-blue-900 py-4 rounded-2xl items-center"
          >
            <Text className="text-white font-semibold text-base">
              Salvar
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}