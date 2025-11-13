import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import StatusBar from '../components/StatusBar';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { RootStackParamList, Invoice } from '../types';

type DashboardScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Dashboard'>;

const mockInvoices: Invoice[] = [
  {
    id: '1',
    clientName: 'David Miller',
    amount: 250,
    description: 'Beer delivery',
    date: 'Nov 10',
    dueDate: 'Nov 17, 2025',
    status: 'paid',
    sentDate: 'Nov 10, 2025',
    sentVia: 'Email',
  },
  {
    id: '2',
    clientName: 'Sarah Johnson',
    amount: 800,
    description: 'Consulting',
    date: 'Nov 12',
    dueDate: 'Nov 19, 2025',
    status: 'pending',
    sentDate: 'Nov 12, 2025',
    sentVia: 'Email',
  },
];

export default function DashboardScreen() {
  const navigation = useNavigation<DashboardScreenNavigationProp>();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <StatusBar />
      <Header
        leftIcon="✕"
        rightIcon="👤"
        onRightPress={() => navigation.navigate('Settings')}
      />

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Text className="text-4xl font-bold text-white mb-2">Hello, John</Text>
        <Text className="text-textSecondary text-base mb-8">
          Here's a summary of your invoices
        </Text>

        <Card className="mb-5">
          <Text className="text-textSecondary text-xs uppercase tracking-wider mb-3">
            Total income
          </Text>
          <Text className="text-5xl font-bold text-white" style={{ fontFamily: 'monospace' }}>
            $2,400
          </Text>
        </Card>

        <View className="flex-row gap-4 mb-5">
          <Card className="flex-1">
            <Text className="text-4xl font-bold text-white mb-2">9</Text>
            <Text className="text-textSecondary text-sm">Paid</Text>
          </Card>
          <Card className="flex-1">
            <Text className="text-4xl font-bold text-white mb-2">3</Text>
            <Text className="text-textSecondary text-sm">Pending</Text>
          </Card>
        </View>

        <Button
          title="Create new invoice"
          onPress={() => navigation.navigate('CreateInvoice')}
          className="mb-8"
        />

        <Text className="text-2xl font-bold text-white mb-5">Recent Invoices</Text>

        {mockInvoices.map((invoice) => (
          <TouchableOpacity
            key={invoice.id}
            onPress={() => navigation.navigate('InvoiceDetails', { invoice })}
            activeOpacity={0.8}
          >
            <Card className="mb-3 flex-row justify-between items-start">
              <View className="flex-1">
                <Text className="text-white text-base font-semibold mb-1.5">
                  {invoice.clientName}
                </Text>
                <Text className="text-textSecondary text-sm">
                  {invoice.description} • {invoice.date}
                </Text>
                <StatusBadge status={invoice.status} />
              </View>
              <Text className="text-white text-xl font-bold" style={{ fontFamily: 'monospace' }}>
                ${invoice.amount}
              </Text>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
