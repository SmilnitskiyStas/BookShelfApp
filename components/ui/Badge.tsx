import React from 'react';
import { Text, View } from 'react-native';

type Variant = 'default' | 'success' | 'warning' | 'error' | 'info';

const variantClasses: Record<Variant, string> = {
  default: 'bg-gray-100 dark:bg-gray-700',
  success: 'bg-green-100 dark:bg-green-900',
  warning: 'bg-yellow-100 dark:bg-yellow-900',
  error: 'bg-red-100 dark:bg-red-900',
  info: 'bg-blue-100 dark:bg-blue-900',
};

const textClasses: Record<Variant, string> = {
  default: 'text-gray-700 dark:text-gray-300',
  success: 'text-green-700 dark:text-green-300',
  warning: 'text-yellow-700 dark:text-yellow-300',
  error: 'text-red-700 dark:text-red-300',
  info: 'text-blue-700 dark:text-blue-300',
};

type Props = {
  label: string;
  variant?: Variant;
};

export function Badge({ label, variant = 'default' }: Props) {
  return (
    <View className={`px-2 py-1 rounded-full ${variantClasses[variant]}`}>
      <Text className={`text-xs font-medium ${textClasses[variant]}`}>{label}</Text>
    </View>
  );
}
