import { Ionicons } from "@expo/vector-icons";
import { Modal, Text, TouchableOpacity, View } from "react-native";

interface BookingSuccessModalProps {
  visible: boolean;
  onClose: () => void;
}

export function BookingSuccessModal({
  visible,
  onClose,
}: BookingSuccessModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/40 px-6">
        <View className="bg-white w-full rounded-3xl p-6 items-center">

          {/* Ícone */}
          <View className="bg-green-100 p-4 rounded-full mb-4">
            <Ionicons name="checkmark" size={40} color="#16A34A" />
          </View>

          <Text className="text-xl font-bold text-center">
            Show de bola! 🎉
          </Text>

          <Text className="text-gray-500 text-center mt-2">
            Horário confirmado com sucesso.
          </Text>

          <TouchableOpacity
            onPress={onClose}
            className="mt-6 bg-[#0F3B69] px-6 py-3 rounded-full w-full items-center"
          >
            <Text className="text-white font-semibold">
              Fechar
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}