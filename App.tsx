import './global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { RootStackParamList } from './types';

// Screens
import DashboardScreen from './screens/DashboardScreen';
import CreateInvoiceScreen from './screens/CreateInvoiceScreen';
import InvoicePreviewScreen from './screens/InvoicePreviewScreen';
import SendInvoiceScreen from './screens/SendInvoiceScreen';
import InvoiceDetailsScreen from './screens/InvoiceDetailsScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#111213' },
            gestureEnabled: true,
            gestureDirection: 'horizontal',
          }}
          initialRouteName="Dashboard"
        >
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="CreateInvoice" component={CreateInvoiceScreen} />
          <Stack.Screen name="InvoicePreview" component={InvoicePreviewScreen} />
          <Stack.Screen name="SendInvoice" component={SendInvoiceScreen} />
          <Stack.Screen name="InvoiceDetails" component={InvoiceDetailsScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
