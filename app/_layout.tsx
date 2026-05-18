import '../global.css';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { initDatabase } from '@/lib/db/schema';

export default function RootLayout() {
  useEffect(() => {
    initDatabase().catch(console.error);
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="book/[id]"
          options={{
            headerShown: true,
            headerTitle: '',
            headerBackTitle: 'Назад',
            presentation: 'card',
          }}
        />
        <Stack.Screen
          name="book/add"
          options={{
            headerShown: true,
            headerTitle: 'Нова книга',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="quote/add"
          options={{
            headerShown: true,
            headerTitle: 'Нова цитата',
            presentation: 'modal',
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
