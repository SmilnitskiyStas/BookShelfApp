import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';

type Props = TextInputProps & {
  label?: string;
  error?: string;
  hint?: string;
};

export function Input({ label, error, hint, ...props }: Props) {
  return (
    <View className="gap-1">
      {label && (
        <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </Text>
      )}
      <TextInput
        {...props}
        className={`border rounded-xl px-4 py-3 text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
          error
            ? 'border-red-500'
            : 'border-gray-300 dark:border-gray-600 focus:border-violet-600'
        } ${props.className ?? ''}`}
        placeholderTextColor="#9CA3AF"
      />
      {error && <Text className="text-xs text-red-500">{error}</Text>}
      {hint && !error && <Text className="text-xs text-gray-400">{hint}</Text>}
    </View>
  );
}
