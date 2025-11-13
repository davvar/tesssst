import React from 'react';
import { View, Text } from 'react-native';

interface StatusBadgeProps {
  status: 'paid' | 'pending' | 'overdue';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusStyles = () => {
    switch (status) {
      case 'paid':
        return 'bg-success/15';
      case 'pending':
        return 'bg-warning/15';
      case 'overdue':
        return 'bg-error/15';
      default:
        return 'bg-secondary';
    }
  };

  const getTextColor = () => {
    switch (status) {
      case 'paid':
        return 'text-success';
      case 'pending':
        return 'text-warning';
      case 'overdue':
        return 'text-error';
      default:
        return 'text-white';
    }
  };

  return (
    <View className={`${getStatusStyles()} px-3 py-1.5 rounded-lg self-start mt-2`}>
      <Text className={`${getTextColor()} text-xs font-semibold capitalize`}>
        {status}
      </Text>
    </View>
  );
}
