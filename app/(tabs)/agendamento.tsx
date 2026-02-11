import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";

export default function Agendamento() {
  return (
    <SafeAreaView className="flex-1 bg-[#F2F2F2] px-6">

      <View className="mt-10 flex-row items-start justify-between">
        
        {/* Title */}
        <Text className="text-[22px] font-semibold text-zinc-900 leading-[38px] ml-4 mt-2">
          Seus{"\n"}
          <Text className="bg-[#1E3A5F] text-white px-2 py-1 rounded-md">
            agendamentos
          </Text>
        </Text>

        {/* Button */}
        <TouchableOpacity className="flex-row items-center bg-[#1E3A5F] px-4 py-2 rounded-full mt-14 mr-8">
          <Text className="text-white text-sm font-medium mr-1">
            Hoje
          </Text>
          <Ionicons name="chevron-down" size={16} color="white" />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}