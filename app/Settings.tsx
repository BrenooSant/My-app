import { supabase } from "@/lib/supabase";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
  
  function openWhatsApp() {
    Linking.openURL("https://wa.me/5599999999999"); 
  }

  function openEmail() {
    Linking.openURL("mailto:suporte@seuapp.com");
  }

  function openTerms() {
    Linking.openURL("https://seusite.com/termos");
  }

  function openPrivacy() {
    Linking.openURL("https://seusite.com/privacidade");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/LoginScreen");
  }

  function handleDeleteAccount() {
    Alert.alert(
      "Excluir conta",
      "Tem certeza que deseja excluir sua conta? Essa ação não poderá ser desfeita.",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            const {
              data: { user },
            } = await supabase.auth.getUser();

            if (!user) return;

            await supabase.rpc("delete_user_account");
            await supabase.auth.signOut();
            router.replace("/LoginScreen");

            await supabase.auth.signOut();
            router.replace("/LoginScreen");
          },
        },
      ]
    );
  }

  function SectionTitle({ title }: { title: string }) {
    return (
      <Text className="text-sm text-gray-500 font-semibold mt-12 mb-3">
        {title}
      </Text>
    );
  }

  function SettingItem({
    label,
    icon,
    onPress,
    destructive = false,
  }: any) {
    return (
      <TouchableOpacity
        onPress={onPress}
        className="flex-row items-center justify-between py-4 border-b border-gray-200"
      >
        <View className="flex-row items-center gap-3">
          <Ionicons
            name={icon}
            size={20}
            color={destructive ? "#EF4444" : "#0F3B69"}
          />
          <Text
            className={`text-base ${
              destructive ? "text-red-500" : "text-black"
            }`}
          >
            {label}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color="#999" />
      </TouchableOpacity>
    );
  }

  return (
    <View className="flex-1 bg-[#F5F6F8]">
      <ScrollView className="px-6 pt-12 pb-20">
        

        <Text className="text-2xl font-bold mt-16 mb-[-8] text-left ml-16">
          Configurações
        </Text>
        <TouchableOpacity
            onPress={() => router.back()}
            className="mt-[-24] h-10 w-10 items-center justify-center rounded-full bg-blue-900/20"
          >
            <Ionicons name="chevron-back" size={22} color="#fff" />
          </TouchableOpacity>

        {/* RESERVAS */}
        <SectionTitle title="Reservas" />

        <View className="bg-white rounded-2xl px-4 mt-2">
          <SettingItem
            label="Política de cancelamento"
            icon="document-text-outline"
            onPress={() =>
              Alert.alert(
                "Política de Cancelamento",
                "Você pode cancelar sua reserva até 2 horas antes do horário marcado.\n\nApós esse prazo poderá ser aplicada taxa de 50%.\n\nEm caso de não comparecimento, o valor não será reembolsado."
              )
            }
          />
        </View>

        {/* SUPORTE */}
        <SectionTitle title="Suporte" />

        <View className="bg-white rounded-2xl px-4">
          <SettingItem
            label="Falar com suporte"
            icon="logo-whatsapp"
            onPress={openWhatsApp}
          />
          <SettingItem
            label="Enviar email"
            icon="mail-outline"
            onPress={openEmail}
          />
        </View>

        {/* LEGAL */}
        <SectionTitle title="Legal" />

        <View className="bg-white rounded-2xl px-4">
          <SettingItem
            label="Termos de uso"
            icon="document-outline"
            onPress={openTerms}
          />
          <SettingItem
            label="Política de privacidade"
            icon="shield-checkmark-outline"
            onPress={openPrivacy}
          />
        </View>

        {/* CONTA */}
        <SectionTitle title="Conta" />

        <View className="bg-white rounded-2xl px-4">
          <SettingItem
            label="Sair"
            icon="log-out-outline"
            onPress={handleLogout}
          />
          <SettingItem
            label="Excluir conta"
            icon="trash-outline"
            destructive
            onPress={handleDeleteAccount}
          />
        </View>

        {/* VERSÃO */}
        <Text className="text-center text-gray-400 text-sm mt-10">
          Versão 1.0.0
        </Text>

      </ScrollView>
    </View>
  );
}