import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import StatusBar from '../components/StatusBar';
import Header from '../components/Header';
import Card from '../components/Card';
import Button from '../components/Button';
import { RootStackParamList } from '../types';

type SendInvoiceScreenNavigationProp = StackNavigationProp<RootStackParamList, 'SendInvoice'>;
type SendInvoiceScreenRouteProp = RouteProp<RootStackParamList, 'SendInvoice'>;

export default function SendInvoiceScreen() {
  const navigation = useNavigation<SendInvoiceScreenNavigationProp>();
  const route = useRoute<SendInvoiceScreenRouteProp>();
  const { invoice } = route.params;

  const [email, setEmail] = useState('john@email.com');
  const [message, setMessage] = useState(
    `Hi ${invoice.clientName.split(' ')[0]},\n\nPlease find attached invoice #${invoice.id} for $${invoice.amount.toFixed(2)} for ${invoice.description}.\n\nPayment is due by ${invoice.dueDate}.\n\nThank you for your business!`
  );

  const handleSendEmail = () => {
    navigation.navigate('Dashboard');
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <StatusBar />
      <Header leftIcon="←" rightIcon="⋯" />

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-bold text-white mb-5">Send Invoice</Text>

        <Card className="mb-5">
          <Text className="text-white text-base font-semibold mb-1">
            {invoice.clientName}
          </Text>
          <Text className="text-textSecondary text-sm">
            Invoice #{invoice.id} • ${invoice.amount.toFixed(2)}
          </Text>
        </Card>

        <View className="mb-6">
          <Text className="text-textSecondary text-sm mb-2">Recipient email</Text>
          <TextInput
            className="bg-card border border-secondary rounded-xl p-4 text-white text-base"
            placeholder="john@email.com"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View className="mb-4">
          <Text className="text-textSecondary text-sm mb-2">Message (AI-generated)</Text>
          <TextInput
            className="bg-card border border-secondary rounded-xl p-4 text-white text-base"
            placeholder="Message"
            placeholderTextColor="#666"
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={8}
            style={{ textAlignVertical: 'top', minHeight: 150 }}
          />
        </View>

        <View className="flex-row items-center bg-primary/15 px-4 py-2 rounded-full self-start mb-6">
          <Text className="text-xl mr-1.5">✨</Text>
          <Text className="text-primary text-sm font-medium">Message polished by AI</Text>
        </View>

        <Button title="Send via Email" onPress={handleSendEmail} className="mb-6" />

        <View className="flex-row flex-wrap gap-3 mb-5">
          <TouchableOpacity
            className="bg-card border border-secondary rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">💬</Text>
            <Text className="text-white text-sm">WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-card border border-secondary rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">📋</Text>
            <Text className="text-white text-sm">Copy Link</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-card border border-secondary rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">📤</Text>
            <Text className="text-white text-sm">Share</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-card border border-secondary rounded-2xl p-4 items-center flex-1 min-w-[160px]"
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-2">📥</Text>
            <Text className="text-white text-sm">Download PDF</Text>
          </TouchableOpacity>
        </View>

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
