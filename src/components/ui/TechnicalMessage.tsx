import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../../../core/theme';

export type TechnicalMessageType = 'info' | 'warning' | 'error' | 'success';

interface TechnicalMessageProps {
  message?: string | null;
  type?: TechnicalMessageType;
  style?: ViewStyle;
}

export function TechnicalMessage({
  message,
  type = 'info',
  style,
}: TechnicalMessageProps) {
  if (!message) return null;

  const colorMap: Record<TechnicalMessageType, string> = {
    info: theme.colors.textSecondary,
    warning: theme.colors.warning,
    error: theme.colors.error,
    success: theme.colors.success,
  };

  const activeColor = colorMap[type];

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.dot, { backgroundColor: activeColor }]} />
      <Text style={[styles.text, { color: activeColor }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.xs,
    paddingHorizontal: 2,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: theme.borderRadius.full,
    marginRight: theme.spacing.sm,
  },
  text: {
    ...theme.typography.technical,
    flex: 1,
  },
});
