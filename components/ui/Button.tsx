import React from 'react';
import { ActivityIndicator, Pressable, Text, PressableProps } from 'react-native';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

type Props = PressableProps & {
  label: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: React.ReactNode;
};

const variantClasses: Record<Variant, string> = {
  primary: 'bg-violet-700 active:bg-violet-800',
  secondary: 'bg-violet-100 active:bg-violet-200',
  ghost: 'bg-transparent active:bg-gray-100',
  danger: 'bg-red-500 active:bg-red-600',
};

const textClasses: Record<Variant, string> = {
  primary: 'text-white',
  secondary: 'text-violet-700',
  ghost: 'text-violet-700',
  danger: 'text-white',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-2 rounded-lg',
  md: 'px-4 py-3 rounded-xl',
  lg: 'px-6 py-4 rounded-xl',
};

const textSizeClasses: Record<Size, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  disabled,
  ...props
}: Props) {
  return (
    <Pressable
      {...props}
      disabled={disabled || loading}
      className={`flex-row items-center justify-center gap-2 ${variantClasses[variant]} ${sizeClasses[size]} ${disabled || loading ? 'opacity-50' : ''}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' || variant === 'danger' ? '#fff' : '#7C3AED'} />
      ) : (
        icon
      )}
      <Text className={`font-semibold ${textClasses[variant]} ${textSizeClasses[size]}`}>
        {label}
      </Text>
    </Pressable>
  );
}
