import React from 'react';
import { Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';

type Props = {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
};

export function EmptyState({ title, description, actionLabel, onAction, icon }: Props) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16 gap-4">
      {icon && <View className="mb-2">{icon}</View>}
      <Text className="text-xl font-bold text-gray-800 dark:text-gray-100 text-center">
        {title}
      </Text>
      {description && (
        <Text className="text-sm text-gray-500 dark:text-gray-400 text-center leading-5">
          {description}
        </Text>
      )}
      {actionLabel && onAction && (
        <Button label={actionLabel} onPress={onAction} className="mt-2" />
      )}
    </View>
  );
}
