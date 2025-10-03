import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { useCryptoStore } from '../store/useCryptoStore';

const SettingsScreen = () => {
  const { theme, isDark, toggleTheme } = useThemeStore();
  const { currency, viewMode, setCurrency, setViewMode } = useCryptoStore();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    section: {
      padding: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    sectionTitle: {
      ...theme.typography.h3,
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
    },
    settingLabel: {
      ...theme.typography.body,
      color: theme.colors.text,
    },
    settingValue: {
      ...theme.typography.caption,
      color: theme.colors.primary,
    },
    button: {
      padding: theme.spacing.sm,
      backgroundColor: theme.colors.primary,
      borderRadius: theme.borderRadius.md,
      minWidth: 80,
      alignItems: 'center',
    },
    buttonText: {
      ...theme.typography.caption,
      color: '#FFFFFF',
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            thumbColor={isDark ? theme.colors.secondary : theme.colors.surface}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Currency</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Preferred Currency</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setCurrency(currency === 'usd' ? 'eur' : 'usd')}
          >
            <Text style={styles.buttonText}>{currency.toUpperCase()}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Display</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>View Mode</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              const modes: Array<'compact' | 'standard' | 'detailed'> = ['compact', 'standard', 'detailed'];
              const currentIndex = modes.indexOf(viewMode);
              const nextIndex = (currentIndex + 1) % modes.length;
              setViewMode(modes[nextIndex]);
            }}
          >
            <Text style={styles.buttonText}>
              {viewMode.charAt(0).toUpperCase() + viewMode.slice(1)}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SettingsScreen;
