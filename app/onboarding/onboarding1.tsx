import { router } from "expo-router";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Arrow from "../../assets/icons/arrow.svg";

export default function OnboardingScreen() {
  return (
    <SafeAreaView
    className="flex-1 bg-[#f2f2f2]"
    edges={["top"]}
    >
      <View className="flex-1 pt-8">

        {/* Ilustração */}
        <View className="flex-1 px-8 items-center justify-center">
          <Image
            source={require("../../assets/images/volei.png")}
            className="h-80 w-full"
            resizeMode="contain"
          />
        </View>

        {/* CARD + FOOTER (container único) */}
        <View className="w-full rounded-t-[44px] bg-[#f7f7f7] px-8 pt-14 pb-12"
        style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 10,
      }}>

          {/* Texto */}
          <Text className="font-poppinsBold text-center text-2xl font-bold text-[#0f0f0f]">
            Tá marcado
          </Text>

          <Text className="font-poppinsExtraLight mt-4 text-center text-[16px] leading-8 text-[#3e3e3e]">
            Sem confusão, sem desencontro. Só jogar.
          </Text>

          {/* Footer */}
          <View className="mt-12 items-center">
            <TouchableOpacity
              className="mb-8 h-16 w-16 items-center justify-center rounded-full bg-[#003D80]"
              onPress={() => router.replace("/onboarding/onboarding2")}
            >
              <Arrow width={24} height={24} color="#fff" />
            </TouchableOpacity>

            {/* Paginação */}
            <View className="flex-row items-center gap-3">
              <View className="h-4 w-4 rounded-full bg-[#003D80]" />
              <View className="h-4 w-4 rounded-full border border-[#003D80] bg-transparent" />
              <View className="h-4 w-4 rounded-full border border-[#003D80] bg-transparent" />
            </View>
          </View>

        </View>

      </View>
    </SafeAreaView>
  );
}