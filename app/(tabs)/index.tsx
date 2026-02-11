import { useAuth } from "@/contexts/Authcontext";
import { supabase } from "@/lib/supabase";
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

              const session = await supabase.auth.getSession();
              const accessToken = session.data.session?.access_token;

              if (!accessToken) {
                throw new Error("Sessão inválida");
              }

              const res = await fetch(
                `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/delete-account`,
                {
                  method: "POST",
                  headers: {
                    Authorization: `Bearer ${accessToken}`,
                  },
                }
              );

              const text = await res.text();
              console.log("[DELETE ACCOUNT] response:", res.status, text);

              if (!res.ok) {
                throw new Error(text);
              }

              await signOut();
            } catch (err) {
              Alert.alert("Erro", "Não foi possível excluir sua conta.");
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