import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import StatusBar from '../components/StatusBar';
import Header from '../components/Header';
import Button from '../components/Button';
import { RootStackParamList } from '../types';

type InvoicePreviewScreenNavigationProp = StackNavigationProp<RootStackParamList, 'InvoicePreview'>;
type InvoicePreviewScreenRouteProp = RouteProp<RootStackParamList, 'InvoicePreview'>;

export default function InvoicePreviewScreen() {
  const navigation = useNavigation<InvoicePreviewScreenNavigationProp>();
  const route = useRoute<InvoicePreviewScreenRouteProp>();
  const { invoice } = route.params;

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <StatusBar />
      <Header leftIcon="←" rightIcon="✎" />

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-bold text-white mb-5">Invoice Preview</Text>

        <View className="bg-white rounded-2xl p-8 mb-5">
          <View className="border-b-2 border-gray-200 pb-6 mb-6">
            <Text className="text-black text-3xl font-bold mb-2">INVOICE</Text>
            <Text className="text-gray-600 text-sm">#{invoice.id}</Text>
          </View>

          <View className="mb-6">
            <Text className="text-gray-600 text-xs uppercase tracking-wide mb-1.5">From</Text>
            <Text className="text-black text-base font-medium">Your Business Name</Text>
            <Text className="text-gray-600 text-sm">business@email.com</Text>
          </View>

          <View className="mb-6">
            <Text className="text-gray-600 text-xs uppercase tracking-wide mb-1.5">Bill To</Text>
            <Text className="text-black text-base font-medium">{invoice.clientName}</Text>
          </View>

          <View className="mb-6">
            <Text className="text-gray-600 text-xs uppercase tracking-wide mb-1.5">Date</Text>
            <Text className="text-black text-base font-medium">{invoice.date}</Text>
          </View>

          <View className="mb-6">
            <Text className="text-gray-600 text-xs uppercase tracking-wide mb-1.5">Due Date</Text>
            <Text className="text-black text-base font-medium">{invoice.dueDate}</Text>
          </View>

          <View className="border-t-2 border-gray-200 pt-6">
            {invoice.items?.map((item, index) => (
              <View key={index} className="flex-row justify-between mb-4">
                <Text className="text-black font-medium">{item.description}</Text>
                <Text className="text-black font-bold" style={{ fontFamily: 'monospace' }}>
                  ${item.amount.toFixed(2)}
                </Text>
              </View>
            ))}

            <View className="border-t-2 border-black pt-4 flex-row justify-between">
              <Text className="text-black text-2xl font-bold">TOTAL</Text>
              <Text className="text-black text-2xl font-bold" style={{ fontFamily: 'monospace' }}>
                ${invoice.amount.toFixed(2)}
              </Text>
            </View>
          </View>
        </View>

        <Button
          title="Send Invoice"
          onPress={() => navigation.navigate('SendInvoice', { invoice })}
          className="mb-3"
        />
        <Button title="Save as Draft" variant="secondary" className="mb-5" />
      </ScrollView>
    </SafeAreaView>
  );
}
