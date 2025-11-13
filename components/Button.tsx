import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';

interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export default function Button({ onPress, title, variant = 'primary', className = '' }: ButtonProps) {
  const baseClasses = 'rounded-2xl py-5 px-6 items-center';
  const variantClasses = variant === 'primary'
    ? 'bg-primary'
    : 'bg-card border border-secondary';

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`${baseClasses} ${variantClasses} ${className}`}
      activeOpacity={0.8}
    >
      <Text className="text-white text-lg font-semibold">{title}</Text>
    </TouchableOpacity>
  );
}
