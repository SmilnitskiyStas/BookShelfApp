import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as Haptics from 'expo-haptics';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { insertQuote } from '@/lib/db/quotes';
import { tagsToString } from '@/lib/utils';
import { QUOTE_TAGS } from '@/constants/colors';

const schema = z.object({
  text: z.string().min(1, 'Текст цитати обовʼязковий'),
  page_number: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function AddQuoteScreen() {
  const router = useRouter();
  const { bookId } = useLocalSearchParams<{ bookId: string }>();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const onSubmit = async (data: FormData) => {
    if (!bookId) {
      Alert.alert('Помилка', 'Книгу не вказано');
      return;
    }
    try {
      setSaving(true);
      await insertQuote({
        book_id: bookId,
        text: data.text,
        page_number: data.page_number ? parseInt(data.page_number, 10) : undefined,
        tags: selectedTags.length ? tagsToString(selectedTags) : undefined,
      });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch {
      Alert.alert('Помилка', 'Не вдалося зберегти цитату');
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      className="flex-1 bg-gray-50 dark:bg-gray-900"
    >
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Controller
          control={control}
          name="text"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Текст цитати *"
              placeholder="Введіть цитату..."
              multiline
              numberOfLines={5}
              value={value}
              onChangeText={onChange}
              error={errors.text?.message}
              className="min-h-24"
            />
          )}
        />

        <Controller
          control={control}
          name="page_number"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Сторінка"
              placeholder="Номер сторінки"
              keyboardType="numeric"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        {/* Tags */}
        <View className="gap-2">
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Теги
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {QUOTE_TAGS.map((tag) => (
              <Pressable
                key={tag}
                onPress={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full ${
                  selectedTags.includes(tag)
                    ? 'bg-violet-700'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                }`}
              >
                <Text
                  className={`text-sm ${
                    selectedTags.includes(tag)
                      ? 'text-white'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  {tag}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Button
          label="Зберегти цитату"
          onPress={handleSubmit(onSubmit)}
          loading={saving}
          className="mt-4"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
