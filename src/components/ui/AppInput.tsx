import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { theme } from '../../../core/theme';
import { TechnicalMessage } from './TechnicalMessage';

interface AppInputProps extends TextInputProps {
  label?: string;
  hint?: string;
  error?: string;
  isPassword?: boolean;
  containerStyle?: ViewStyle;
}

export function AppInput({
  label,
  hint,
  error,
  isPassword = false,
  containerStyle,
  onFocus,
  onBlur,
  style,
  ...rest
}: AppInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hidePassword, setHidePassword] = useState(isPassword);

  const hasError = Boolean(error);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputFocused,
          hasError && styles.inputError,
        ]}
      >
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={theme.colors.textMuted}
          secureTextEntry={isPassword ? hidePassword : rest.secureTextEntry}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />

        {isPassword ? (
          <TouchableOpacity
            onPress={() => setHidePassword((prev) => !prev)}
            style={styles.toggleButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.toggleText}>
              {hidePassword ? 'Mostrar' : 'Ocultar'}
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {hasError ? (
        <TechnicalMessage message={error} type="error" />
      ) : hint ? (
        <TechnicalMessage message={hint} type="info" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: theme.spacing.md,
  },
  label: {
    ...theme.typography.label,
    color: theme.colors.textPrimary,
    marginBottom: 6,
    marginLeft: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceInput,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
    borderRadius: theme.borderRadius.md,
    minHeight: 52,
    paddingHorizontal: theme.spacing.md,
  },
  inputFocused: {
    borderColor: theme.colors.borderFocus,
    backgroundColor: theme.colors.white,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  input: {
    ...theme.typography.body,
    flex: 1,
    color: theme.colors.textPrimary,
    paddingVertical: 12,
  },
  toggleButton: {
    marginLeft: theme.spacing.sm,
  },
  toggleText: {
    ...theme.typography.technical,
    fontWeight: '600',
    color: theme.colors.primary,
  },
});
