import React from 'react';
import { View } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <View className={`bg-card rounded-3xl p-6 ${className}`}>
      {children}
    </View>
  );
}
