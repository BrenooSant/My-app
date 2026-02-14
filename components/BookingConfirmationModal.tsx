import { Modal, Text, TouchableOpacity, View } from "react-native";

interface BookingConfirmationModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;

  courtName: string;
  unitName: string;
  sport: string | string[];
  date: string;
  time: string;
  price: number;
}

export function BookingConfirmationModal({
  visible,
  onClose,
  onConfirm,
  courtName,
  unitName,
  sport,
  date,
  time,
  price,
}: BookingConfirmationModalProps) {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View className="flex-1 justify-end bg-black/40">
        <View className="bg-white rounded-t-3xl px-6 py-6">

          {/* Handle */}
          <View className="items-center mb-4">
            <View className="w-12 h-1.5 bg-gray-300 rounded-full" />
          </View>

          <Text className="text-xl font-bold mb-4">
            Confirmar reserva
          </Text>

          <View className="bg-gray-100 p-4 rounded-2xl mb-4">
            <Text className="text-lg font-semibold">
              {courtName}
            </Text>

            <Text className="text-gray-600 mt-1">
              Quadra: {unitName}
            </Text>

            <Text className="text-gray-600">
            Esporte: {Array.isArray(sport) ? sport.join(", ") : sport}
            </Text>

            <Text className="text-gray-600">
              Data: {date}
            </Text>

            <Text className="text-gray-600">
              Horário: {time}
            </Text>

            <Text className="text-blue-700 font-bold mt-3">
              R$ {price}
            </Text>
          </View>

          <TouchableOpacity
            className="bg-blue-700 py-4 rounded-2xl items-center mb-3"
            onPress={onConfirm}
          >
            <Text className="text-white font-bold">
              Confirmar agendamento
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose} className="items-center">
            <Text className="text-gray-500">
              Cancelar
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}