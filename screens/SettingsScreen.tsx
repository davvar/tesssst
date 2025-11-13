import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import StatusBar from '../components/StatusBar';
import Header from '../components/Header';

export default function SettingsScreen() {
  const navigation = useNavigation();
  const [aiInvoiceEnabled, setAiInvoiceEnabled] = useState(true);
  const [aiEmailEnabled, setAiEmailEnabled] = useState(true);

  const SettingsItem = ({
    label,
    value,
    onPress,
    showChevron = true,
  }: {
    label: string;
    value?: string;
    onPress?: () => void;
    showChevron?: boolean;
  }) => (
    <TouchableOpacity
      className="bg-card rounded-2xl p-5 mb-3 flex-row justify-between items-center"
      onPress={onPress}
      activeOpacity={0.8}
      disabled={!onPress}
    >
      <View className="flex-1">
        <Text className="text-white text-base font-medium">{label}</Text>
        {value && <Text className="text-textSecondary text-sm mt-1">{value}</Text>}
      </View>
      {showChevron && <Text className="text-white text-xl">›</Text>}
    </TouchableOpacity>
  );

  const ToggleItem = ({
    label,
    description,
    value,
    onToggle,
  }: {
    label: string;
    description: string;
    value: boolean;
    onToggle: () => void;
  }) => (
    <TouchableOpacity
      className="bg-card rounded-2xl p-5 mb-3 flex-row justify-between items-center"
      onPress={onToggle}
      activeOpacity={0.8}
    >
      <View className="flex-1">
        <Text className="text-white text-base font-medium">{label}</Text>
        <Text className="text-textSecondary text-sm mt-1">{description}</Text>
      </View>
      <View className={`w-12 h-7 rounded-full ${value ? 'bg-primary' : 'bg-secondary'} p-0.5`}>
        <View
          className={`w-6 h-6 rounded-full bg-white ${
            value ? 'self-end' : 'self-start'
          }`}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top']}>
      <StatusBar />
      <Header leftIcon="←" rightIcon="" />

      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <Text className="text-2xl font-bold text-white mb-8">Settings</Text>

        <Text className="text-textSecondary text-xs uppercase tracking-wider mb-3">
          Business Info
        </Text>

        <SettingsItem label="Business Name" value="Your Business Name" onPress={() => {}} />
        <SettingsItem label="Email" value="business@email.com" onPress={() => {}} />
        <SettingsItem label="Logo" value="Upload image" onPress={() => {}} />

        <Text className="text-textSecondary text-xs uppercase tracking-wider mb-3 mt-8">
          AI Features
        </Text>

        <ToggleItem
          label="AI Invoice Generation"
          description="Create invoices with natural language"
          value={aiInvoiceEnabled}
          onToggle={() => setAiInvoiceEnabled(!aiInvoiceEnabled)}
        />

        <ToggleItem
          label="AI Email Messages"
          description="Auto-generate professional emails"
          value={aiEmailEnabled}
          onToggle={() => setAiEmailEnabled(!aiEmailEnabled)}
        />

        <Text className="text-textSecondary text-xs uppercase tracking-wider mb-3 mt-8">
          Subscription
        </Text>

        <SettingsItem label="Current Plan" value="Pro • $4.99/month" onPress={() => {}} />
        <SettingsItem
          label="Invoices this month"
          value="12 of unlimited"
          showChevron={false}
        />

        <Text className="text-textSecondary text-xs uppercase tracking-wider mb-3 mt-8">
          Support
        </Text>

        <SettingsItem label="Help & Support" onPress={() => {}} />
        <SettingsItem label="Privacy Policy" onPress={() => {}} />

        <TouchableOpacity
          className="bg-card rounded-2xl p-5 mb-5 border border-error"
          activeOpacity={0.8}
        >
          <Text className="text-error text-base font-medium">Sign Out</Text>
        </TouchableOpacity>

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
