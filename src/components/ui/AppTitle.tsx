import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../../../core/theme';

interface AppTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  uppercase?: boolean;
  style?: ViewStyle;
}

export function AppTitle({
  title,
  subtitle,
  align = 'left',
  uppercase = true,
  style,
}: AppTitleProps) {
  return (
    <View style={[styles.container, align === 'center' && styles.centered, style]}>
      <Text
        style={[
          styles.title,
          align === 'center' && styles.textCenter,
        ]}
      >
        {uppercase ? title.toUpperCase() : title}
      </Text>

      {subtitle ? (
        <Text
          style={[
            styles.subtitle,
            align === 'center' && styles.textCenter,
          ]}
        >
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  centered: {
    alignItems: 'center',
  },
  title: {
    ...theme.typography.titleScreen,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  textCenter: {
    textAlign: 'center',
  },
});
