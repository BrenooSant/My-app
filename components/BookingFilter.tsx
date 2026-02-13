import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";

export type FilterOption = "today" | "7days" | "1month";

interface BookingFilterProps {
  value: FilterOption;
  onChange: (value: FilterOption) => void;
}

export function BookingFilter({ value, onChange }: BookingFilterProps) {
  const [open, setOpen] = useState(false);

  function getLabel(option: FilterOption) {
    switch (option) {
      case "today":
        return "Hoje";
      case "7days":
        return "7 dias";
      case "1month":
        return "1 mês";
    }
  }

  function handleSelect(option: FilterOption) {
    onChange(option);
    setOpen(false);
  }

  return (
    <>
      {/* BOTÃO */}
      <TouchableOpacity
        onPress={() => setOpen(true)}
        className="flex-row items-center bg-[#1E3A5F] px-4 py-2 rounded-full"
      >
        <Text className="text-white text-sm font-medium mr-1">
          {getLabel(value)}
        </Text>
        <Ionicons name="chevron-down" size={16} color="white" />
      </TouchableOpacity>

      {/* MODAL */}
      <Modal transparent visible={open} animationType="fade">
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setOpen(false)}
          className="flex-1 bg-black/40 justify-center items-center"
        >
          <View className="bg-white w-64 rounded-2xl p-4">

            {(["today", "7days", "1month"] as FilterOption[]).map((option) => (
              <TouchableOpacity
                key={option}
                onPress={() => handleSelect(option)}
                className="py-3"
              >
                <Text
                  className={`text-base ${
                    value === option
                      ? "text-[#1E3A5F] font-semibold"
                      : "text-zinc-700"
                  }`}
                >
                  {getLabel(option)}
                </Text>
              </TouchableOpacity>
            ))}

          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}