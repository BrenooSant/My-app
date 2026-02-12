import type { Court } from "@/types/court";
import { Image, Text, TouchableOpacity, View } from "react-native";

export function CourtCard({ court }: { court: Court }) {
  return (
    <View className="flex-row items-center py-6 border-b border-zinc-200">
      
      {/* IMAGEM */}
      <Image
        source={{ uri: court.image_url }}
        className="w-24 h-24 rounded-2xl"
        resizeMode="cover"
      />

      {/* TEXTOS */}
      <View className="flex-1 ml-4 justify-center">
        <Text className="text-xl font-bold text-black">
          {court.name}
        </Text>

        <Text
          className="text-base text-zinc-500 mt-2 leading-5"
          numberOfLines={2}
        >
          {court.location}
        </Text>
      </View>

      {/* PREÇO */}
      <TouchableOpacity className="bg-[#0F3B69] px-4 py-2 rounded-xl mt-20">
        <Text className="text-white font-semibold text-sm">
          R${court.price}
        </Text>
      </TouchableOpacity>

    </View>
  );
}