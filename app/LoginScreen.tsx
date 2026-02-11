import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../contexts/Authcontext";

export default function LoginScreen() {
  
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function handleLogin() {
  try {
    setLoading(true);
    setError(null);
    console.log(email, password);
    await signIn(email, password);

  } catch (err: any) {
    setError(err.message ?? "Erro ao entrar");
  } finally {
    setLoading(false);
  }
  async function handleLogin() {
  try {
    console.log("[LOGIN] pressed:", { email, password });

    setLoading(true);
    setError(null);

    await signIn(email, password);

    console.log("[LOGIN] signIn finished");
  } catch (err: any) {
    console.log("[LOGIN] error:", err);
    setError(err.message ?? "Erro ao entrar");
  } finally {
    setLoading(false);
  }
}
}
  return (
    <SafeAreaView className="flex-1 bg-[#f2f2f2]" edges={["top"]}>
      <View className="flex-1 px-6 pt-6 pb-8">

        {/* Logo */}
        <View className="mt-16 flex-row items-center justify-center gap-2">
          <Ionicons name="logo-octocat" size={32} color="#1e40ff" />
          <Text
            className="text-[22px] text-[#111]"
            style={{ fontFamily: "Poppins_700Bold" }}
          >
            Brand
          </Text>
        </View>

        {/* Header */}
        <View className="mt-16 items-center">
          <Text
            className="text-[26px] text-[#212121]"
            style={{ fontFamily: "Poppins_600SemiBold" }}
          >
            Seja bem-vindo
          </Text>
          <Text
            className="mt-1 text-[16px] text-[#888]"
            style={{ fontFamily: "Poppins_400Regular" }}
          >
            Entre ou crie sua conta
          </Text>
        </View>

        {/* Form */}
        <View className="mt-12">
          {/* Email */}
          <Text
            className="mb-2 text-[14px] text-[#212121]"
            style={{ fontFamily: "Poppins_500Medium" }}
          >
            Email
          </Text>

          <View className="flex-row items-center rounded-xl bg-[#e9e9e9] px-4 py-3">
            <TextInput
            placeholder="Digite seu email"
            placeholderTextColor="#b0b0b0"
            className="flex-1 text-[15px] text-[#3f3f3f]"
            style={{ fontFamily: "Poppins_400Regular" }}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
           />
            <Ionicons name="mail-outline" size={20} color="#9b9b9b" />
          </View>

          {/* Senha */}
          <Text
            className="mb-2 mt-6 text-[14px] text-[#212121]"
            style={{ fontFamily: "Poppins_500Medium" }}
          >
            Senha
          </Text>

          <View className="flex-row items-center rounded-xl bg-[#e9e9e9] px-4 py-3">
            <TextInput
            placeholder="Digite sua senha"
            secureTextEntry
            placeholderTextColor="#b0b0b0"
            className="flex-1 text-[15px] text-[#3f3f3f]"
            style={{ fontFamily: "Poppins_400Regular" }}
            value={password}
            onChangeText={setPassword}
            />
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#9b9b9b"
            />
          </View>

          {/* Forgot */}
          <TouchableOpacity className="mt-3 self-end">
            <Text
              className="text-[13px] text-[#08226d]"
              style={{ fontFamily: "Poppins_500Medium" }}
            >
              Esqueceu sua senha?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View className="mt-auto items-center">
          <TouchableOpacity
          onPress={handleLogin}
          disabled={loading}
          className="w-full rounded-xl bg-[#223b89] py-4"
          >
          <Text className="text-center text-[18px] text-white">
            {loading ? "Entrando..." : "Entrar"}
          </Text>
          </TouchableOpacity>

          <View className="mt-6 flex-row items-center gap-2">
            <Text
              className="text-[14px] text-[#1b1b1b]"
              style={{ fontFamily: "Poppins_400Regular" }}
            >
              Não possui conta?
            </Text>

            <TouchableOpacity>
              <Text
                className="text-[14px] text-[#082d6f]"
                style={{ fontFamily: "Poppins_600SemiBold" }}
                onPress={() => router.push("/Register")}
              >
                Crie já
              </Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}