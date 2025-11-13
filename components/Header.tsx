import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

interface HeaderProps {
  leftIcon?: string;
  rightIcon?: string;
  onLeftPress?: () => void;
  onRightPress?: () => void;
}

export default function Header({ leftIcon = '✕', rightIcon = '👤', onLeftPress, onRightPress }: HeaderProps) {
  const navigation = useNavigation();

  const handleLeftPress = () => {
    if (onLeftPress) {
      onLeftPress();
    } else {
      navigation.goBack();
    }
  };

  return (
    <View className="flex-row justify-between items-center px-6 py-5">
      <TouchableOpacity
        className="w-10 h-10 rounded-full bg-card items-center justify-center"
        onPress={handleLeftPress}
        activeOpacity={0.8}
      >
        <Text className="text-white text-xl">{leftIcon}</Text>
      </TouchableOpacity>

      {rightIcon && (
        <TouchableOpacity
          className="w-10 h-10 rounded-full bg-card items-center justify-center"
          onPress={onRightPress}
          activeOpacity={0.8}
        >
          <Text className="text-white text-xl">{rightIcon}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
