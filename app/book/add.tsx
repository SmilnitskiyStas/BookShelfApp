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
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as Haptics from 'expo-haptics';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { insertBook } from '@/lib/db/books';
import { BookStatus } from '@/types/database';
import { BOOK_STATUS_LABELS } from '@/constants/colors';

const schema = z.object({
  title: z.string().min(1, 'Назва обовʼязкова'),
  author: z.string().min(1, 'Автор обовʼязковий'),
  total_pages: z.string().optional(),
  genre: z.string().optional(),
  isbn: z.string().optional(),
  purchase_price: z.string().optional(),
  status: z.enum(['want_to_read', 'reading', 'finished', 'paused']),
});

type FormData = z.infer<typeof schema>;

const STATUSES: BookStatus[] = ['want_to_read', 'reading', 'finished', 'paused'];

export default function AddBookScreen() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { status: 'want_to_read' },
  });

  const onSubmit = async (data: FormData) => {
    try {
      setSaving(true);
      await insertBook({
        title: data.title,
        author: data.author,
        status: data.status,
        total_pages: data.total_pages ? parseInt(data.total_pages, 10) : undefined,
        genre: data.genre || undefined,
        isbn: data.isbn || undefined,
        purchase_price: data.purchase_price
          ? parseFloat(data.purchase_price)
          : undefined,
      });
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch {
      Alert.alert('Помилка', 'Не вдалося зберегти книгу');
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
          name="title"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Назва книги *"
              placeholder="Введіть назву"
              value={value}
              onChangeText={onChange}
              error={errors.title?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="author"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Автор *"
              placeholder="Ім'я автора"
              value={value}
              onChangeText={onChange}
              error={errors.author?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="total_pages"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Кількість сторінок"
              placeholder="Наприклад: 320"
              keyboardType="numeric"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="genre"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Жанр"
              placeholder="Фентезі, детектив..."
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="isbn"
          render={({ field: { onChange, value } }) => (
            <Input
              label="ISBN"
              placeholder="978-..."
              keyboardType="numeric"
              value={value}
              onChangeText={onChange}
            />
          )}
        />

        <Controller
          control={control}
          name="purchase_price"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Вартість придбання (грн)"
              placeholder="Тільки локально, не синхронізується"
              keyboardType="decimal-pad"
              value={value}
              onChangeText={onChange}
              hint="Ця інформація зберігається тільки на пристрої"
            />
          )}
        />

        {/* Status selector */}
        <View className="gap-1">
          <Text className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Статус
          </Text>
          <Controller
            control={control}
            name="status"
            render={({ field: { onChange, value } }) => (
              <View className="flex-row flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <Pressable
                    key={s}
                    onPress={() => onChange(s)}
                    className={`px-4 py-2 rounded-xl ${
                      value === s
                        ? 'bg-violet-700'
                        : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <Text
                      className={`text-sm font-medium ${
                        value === s ? 'text-white' : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {BOOK_STATUS_LABELS[s]}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          />
        </View>

        <Button
          label="Зберегти книгу"
          onPress={handleSubmit(onSubmit)}
          loading={saving}
          className="mt-4"
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
