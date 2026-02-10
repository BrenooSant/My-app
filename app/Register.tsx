import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RegisterScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <View className="flex-1 px-6">

        {/* Header */}
        <View className="mt-4 flex-row items-center">
          <TouchableOpacity 
          className="h-9 w-9 items-center justify-center rounded-full bg-[#0b2c63]"
          onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View className="mt-12 items-center">
          <Text
            className="text-[22px] text-[#111]"
            style={{ fontFamily: "Poppins_600SemiBold" }}
          >
            Brand
          </Text>
        </View>

        {/* Form */}
        <View className="mt-10 space-y-4">

          <Input
            placeholder="Nome completo"
            icon="person-outline"
          />

          <Input
            placeholder="Email"
            icon="mail-outline"
            keyboardType="email-address"
          />

          <Input
            placeholder="(+55)"
            icon="call-outline"
            keyboardType="phone-pad"
          />

          <Input
            placeholder="Crie sua senha"
            icon="lock-closed-outline"
            secureTextEntry
          />

          <Input
            placeholder="Confirme sua senha"
            icon="lock-closed-outline"
            secureTextEntry
          />
        </View>

        {/* Terms */}
        <View className="mt-4 flex-row items-start">
          <View className="mt-1 h-4 w-4 rounded border border-[#bdbdbd]" />
          <Text
            className="ml-3 flex-1 text-[12px] text-[#6f6f6f]"
            style={{ fontFamily: "Poppins_400Regular" }}
          >
            Ao marcar a caixa, você concorda com nossos{" "}
            <Text className="text-[#0b2c63]">Termos</Text> e{" "}
            <Text className="text-[#0b2c63]">Condições</Text>.
          </Text>
        </View>

        {/* Footer */}
        <View className="mt-auto pb-8">
          <TouchableOpacity className="h-14 w-full items-center justify-center rounded-2xl bg-[#002f63]">
            <View className="flex-row items-center gap-2">
              <Text
                className="text-[16px] text-white"
                style={{ fontFamily: "Poppins_600SemiBold" }}
              >
                Criar conta
              </Text>
              <Ionicons name="chevron-forward" size={18} color="#fff" />
            </View>
          </TouchableOpacity>

          <View className="mt-4 flex-row justify-center gap-1">
            <Text
              className="text-[13px] text-[#6f6f6f]"
              style={{ fontFamily: "Poppins_400Regular" }}
            >
              Já possui conta?
            </Text>
            <TouchableOpacity>
              <Text
                className="text-[13px] text-[#002f63]"
                style={{ fontFamily: "Poppins_600SemiBold" }}
                onPress={() => router.back()}>
                Entrar
              </Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

/* ---------- Input reutilizável ---------- */

function Input({
  placeholder,
  icon,
  secureTextEntry = false,
  keyboardType = "default",
}: {
  placeholder: string;
  icon: any;
  secureTextEntry?: boolean;
  keyboardType?: any;
}) {
  return (
    <View className="h-12 w-full flex-row items-center rounded-xl bg-[#f2f2f2] px-4">
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#a0a0a0"
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        className="flex-1 text-[14px] text-[#222]"
        style={{ fontFamily: "Poppins_400Regular" }}
      />
      <Ionicons name={icon} size={18} color="#9b9b9b" />
    </View>
  );
}