import { useAuth } from "@/contexts/Authcontext";
import { supabase } from "@/lib/supabase";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, View } from "react-native";

export default function TabOneScreen() {
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  async function handleDeleteAccount() {
    Alert.alert(
      "Excluir conta",
      "Essa ação é permanente e não pode ser desfeita. Deseja continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              setLoading(true);

              // 🔄 1. Força refresh do token
              const { data: refreshData, error: refreshError } =
                await supabase.auth.refreshSession();

              if (refreshError || !refreshData.session) {
                throw new Error("Falha ao atualizar sessão");
              }

              const accessToken = refreshData.session.access_token;

              console.log("[DELETE ACCOUNT] fresh token:", accessToken);

              // 🔥 2. Chama a Edge Function
              const res = await fetch(
              `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/delete-account`,
              {
                method: "POST",
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                  apikey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!, // ✅ ANON
                  "Content-Type": "application/json",
                },
              }
              );

              const text = await res.text();
              console.log("[DELETE ACCOUNT] response:", res.status, text);

              if (!res.ok) {
                throw new Error(text);
              }

              // 🚪 3. Logout após exclusão
              await signOut();
              router.replace("../LoginScreen");
            } catch (err: any) {
              console.error(err);
              Alert.alert(
                "Erro",
                err.message || "Não foi possível excluir sua conta."
              );
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  }

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-xl font-bold">Conta</Text>

      <Button
        title={loading ? "Excluindo..." : "Excluir minha conta"}
        color="red"
        onPress={handleDeleteAccount}
        disabled={loading}
      />
    </View>
  );
}