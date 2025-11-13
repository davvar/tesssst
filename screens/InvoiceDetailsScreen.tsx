import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import StatusBar from '../components/StatusBar';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { RootStackParamList } from '../types';

type InvoiceDetailsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'InvoiceDetails'>;
type InvoiceDetailsScreenRouteProp = RouteProp<RootStackParamList, 'InvoiceDetails'>;

export default function InvoiceDetailsScreen() {
  const navigation = useNavigation<InvoiceDetailsScreenNavigationProp>();
  const route = useRoute<InvoiceDetailsScreenRouteProp>();
  const { invoice } = route.params;

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <StatusBar />
      <Header leftIcon="←" rightIcon="⋮" />

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-bold text-white mb-5">
          Invoice #{invoice.id}
        </Text>

        <Card className="mb-5">
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1">
              <Text className="text-white text-base font-semibold mb-1.5">
                {invoice.clientName}
              </Text>
              <Text className="text-textSecondary text-sm">
                {invoice.description}
              </Text>
            </View>
            <Text className="text-white text-xl font-bold" style={{ fontFamily: 'monospace' }}>
              ${invoice.amount}
            </Text>
          </View>
          <StatusBadge status={invoice.status} />
        </Card>

        <Card className="mb-5">
          <View className="mb-5">
            <Text className="text-textSecondary text-xs uppercase tracking-wide mb-1.5">
              Invoice date
            </Text>
            <Text className="text-white text-base">{invoice.date}</Text>
          </View>

          <View className="mb-5">
            <Text className="text-textSecondary text-xs uppercase tracking-wide mb-1.5">
              Due date
            </Text>
            <Text className="text-warning text-base">{invoice.dueDate}</Text>
          </View>

          <View>
            <Text className="text-textSecondary text-xs uppercase tracking-wide mb-1.5">
              Sent via
            </Text>
            <Text className="text-white text-base">
              {invoice.sentVia} • {invoice.sentDate}
            </Text>
          </View>
        </Card>

        <Button title="Mark as Paid" onPress={() => {}} className="mb-6" />

        <View className="flex-row flex-wrap gap-3 mb-8">
          <TouchableOpacity
            className="bg-card border border-secondary rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">🔔</Text>
            <Text className="text-white text-sm">Send Reminder</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-card border border-secondary rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">✏️</Text>
            <Text className="text-white text-sm">Edit Invoice</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-card border border-secondary rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">📤</Text>
            <Text className="text-white text-sm">Resend</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-card border border-error rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">🗑️</Text>
            <Text className="text-error text-sm">Delete</Text>
          </TouchableOpacity>
        </View>

        <Text className="text-2xl font-bold text-white mb-5">Activity</Text>

        <Card className="mb-5">
          <View className="mb-4">
            <Text className="text-white text-sm">Invoice sent</Text>
            <Text className="text-textSecondary text-xs mt-1">
              {invoice.sentDate}
            </Text>
          </View>

          <View>
            <Text className="text-white text-sm">Invoice created</Text>
            <Text className="text-textSecondary text-xs mt-1">
              {invoice.date}
            </Text>
          </View>
        </Card>

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
