import React from 'react';
import { ActivityIndicator, View } from 'react-native';

type Props = { fullScreen?: boolean };

export function LoadingSpinner({ fullScreen = false }: Props) {
  if (fullScreen) {
    return (
      <View className="flex-1 items-center justify-center bg-white dark:bg-gray-900">
        <ActivityIndicator size="large" color="#7C3AED" />
      </View>
    );
  }
  return (
    <View className="py-8 items-center">
      <ActivityIndicator size="small" color="#7C3AED" />
    </View>
  );
}
