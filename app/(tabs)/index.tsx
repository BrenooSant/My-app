import { useAuth } from "@/contexts/Authcontext";
import { supabase } from "@/lib/supabase";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, View } from "react-native";

export default function TabOneScreen() {
  const { signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  
 async function deleteAccount() {
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    throw new Error("Usuário não autenticado.");
  }

  const { data, error } = await supabase.functions.invoke("delete-account", {
    headers: {
      Authorization: `Bearer ${session.access_token}`,
    },
  });

  if (error) throw error;

  if (!data?.success) {
    throw new Error("Falha ao excluir conta.");
  }
}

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
              await deleteAccount();
              await signOut();
              router.replace("/LoginScreen");
            } catch (err: any) {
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
