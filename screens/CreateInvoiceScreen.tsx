import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import StatusBar from '../components/StatusBar';
import Header from '../components/Header';
import Button from '../components/Button';
import { RootStackParamList, Invoice } from '../types';

type CreateInvoiceScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CreateInvoice'>;

export default function CreateInvoiceScreen() {
  const navigation = useNavigation<CreateInvoiceScreenNavigationProp>();
  const [aiInput, setAiInput] = useState('Invoice John for $200 deliver...');
  const [useAI, setUseAI] = useState(true);
  const [clientName, setClientName] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleGenerate = () => {
    const invoice: Invoice = {
      id: '102',
      clientName: 'John Miller',
      amount: 200,
      description: 'Delivery service',
      date: 'November 13, 2025',
      dueDate: 'November 20, 2025',
      status: 'pending',
      items: [{ description: 'Delivery service', amount: 200 }],
    };
    navigation.navigate('InvoicePreview', { invoice });
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <StatusBar />
      <Header leftIcon="←" rightIcon="⋯" />

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-bold text-white mb-4">New Invoice</Text>

        <View className="flex-row items-center bg-primary/15 px-4 py-2 rounded-full self-start mb-4">
          <Text className="text-xl mr-1.5">✨</Text>
          <Text className="text-primary text-sm font-medium">AI-Powered</Text>
        </View>

        <TextInput
          className="bg-card border-2 border-primary rounded-2xl p-5 text-white text-base mb-4"
          placeholder="Type or say: Invoice John for $200 delivery..."
          placeholderTextColor="#666"
          value={aiInput}
          onChangeText={setAiInput}
          multiline
        />

        <TouchableOpacity
          className="flex-row items-center mb-5"
          onPress={() => setUseAI(!useAI)}
          activeOpacity={0.8}
        >
          <View className="w-6 h-6 rounded-md bg-primary items-center justify-center mr-3">
            {useAI && <Text className="text-white font-bold">✓</Text>}
          </View>
          <Text className="text-white text-base">Generate with AI</Text>
        </TouchableOpacity>

        <Button title="Generate" onPress={handleGenerate} className="mb-10" />

        <Text className="text-2xl font-bold text-white mb-5">Or create manually</Text>

        <View className="mb-6">
          <Text className="text-textSecondary text-sm mb-2">Client name</Text>
          <TextInput
            className="bg-card border border-secondary rounded-xl p-4 text-white text-base"
            placeholder="Enter client name"
            placeholderTextColor="#666"
            value={clientName}
            onChangeText={setClientName}
          />
        </View>

        <View className="mb-6">
          <Text className="text-textSecondary text-sm mb-2">Amount</Text>
          <TextInput
            className="bg-card border border-secondary rounded-xl p-4 text-white text-base"
            placeholder="$0.00"
            placeholderTextColor="#666"
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
          />
        </View>

        <View className="mb-6">
          <Text className="text-textSecondary text-sm mb-2">Description</Text>
          <TextInput
            className="bg-card border border-secondary rounded-xl p-4 text-white text-base"
            placeholder="What's this invoice for?"
            placeholderTextColor="#666"
            value={description}
            onChangeText={setDescription}
            multiline
          />
        </View>

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
