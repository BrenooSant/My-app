import { router } from "expo-router";
import { Image, SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function OnboardingScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      
      {/* Ilustração */}
      <View className="flex-1 items-center justify-center px-6">
        <Image
          source={require("../../assets/images/volei.png")}
          className="w-full h-72"
          resizeMode="contain"
        />
      </View>

      {/* Card */}
      <View className="bg-white rounded-t-3xl px-6 pt-8 pb-6 shadow-sm">
        <Text className="text-2xl font-bold text-gray-900 text-center">
          Tá marcado
        </Text>

        <Text className="text-base text-gray-500 text-center mt-2">
          Sem confusão, sem desencontro. Só jogar.
        </Text>
      </View>

      {/* Footer */}
      <View className="items-center pb-8">
        
        {/* Botão */}
        <TouchableOpacity className="w-14 h-14 rounded-full bg-blue-900 items-center justify-center mb-4" 
        onPress={() => router.replace("/onboarding/onboarding2")} >
        </TouchableOpacity>

        {/* Paginação */}
        <View className="flex-row space-x-2">
          <View className="w-2 h-2 rounded-full bg-blue-900" />
          <View className="w-2 h-2 rounded-full bg-gray-300" />
          <View className="w-2 h-2 rounded-full bg-gray-300" />
        </View>
      </View>

    </SafeAreaView>
  );
}