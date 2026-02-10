import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import * as React from 'react';
import { useState } from 'react';
import { Button } from 'react-native';

export default function TabOneScreen() {
  const [count, setCount] = useState(0);

  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-xl font-bold text-left bg-gray-100">
        Welcome to Native!
      </Text>
      <Button 
      onPress={() => setCount(count + 1)}
      title={`Count: ${count}`}/>

      {/* Separator / Separador */}
      <View className="my-8 h-px w-4/5 bg-gray-900 dark:bg-white/10" />

      {/* Info component */}
      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>
  );
}
