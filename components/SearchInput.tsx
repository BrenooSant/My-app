import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { TextInput, View } from "react-native";

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChangeText,
  placeholder = "Digite qual quadra você procura",
}: SearchInputProps) {
  return (
    <View className="w-full px-6 mt-8">
      <View className="flex-row items-center bg-white rounded-full border border-zinc-200 px-4 py-3 shadow-sm">
        
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          className="flex-1 text-[14px] text-zinc-800"
        />

        <Ionicons name="search" size={18} color="#6B7280" />
        
      </View>
    </View>
  );
}