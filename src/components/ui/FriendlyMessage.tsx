import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { theme } from '../../../core/theme';

export type FriendlyTone = 'sage' | 'terracotta' | 'soft';

interface FriendlyMessageProps {
  children: React.ReactNode;
  tone?: FriendlyTone;
  align?: 'left' | 'center';
  style?: TextStyle;
}

export function FriendlyMessage({
  children,
  tone = 'sage',
  align = 'left',
  style,
}: FriendlyMessageProps) {
  const toneColorMap: Record<FriendlyTone, string> = {
    sage: theme.colors.textFriendly,
    terracotta: theme.colors.secondary,
    soft: theme.colors.textSecondary,
  };

  return (
    <Text
      style={[
        styles.text,
        { color: toneColorMap[tone] },
        align === 'center' && styles.centered,
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    ...theme.typography.friendly,
    marginBottom: theme.spacing.md,
  },
  centered: {
    textAlign: 'center',
  },
});
