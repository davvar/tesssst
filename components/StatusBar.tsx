import React from 'react';
import { View, Text } from 'react-native';

export default function StatusBar() {
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: false
  });

  return (
    <View className="flex-row justify-between items-center px-6 py-4">
      <Text className="text-white font-semibold">{currentTime}</Text>
      <Text className="text-white">📶 📡 🔋</Text>
    </View>
  );
}
