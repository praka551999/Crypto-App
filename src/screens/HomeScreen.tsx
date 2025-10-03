import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { useCryptoStore } from '../store/useCryptoStore';
import { CoinGeckoAPI } from '../services/coinGeckoApi';
import CryptoCard from '../components/crypto/CryptoCard';

const HomeScreen = () => {
  const { theme } = useThemeStore();
  const {
    cryptocurrencies,
    isLoading,
    error,
    currency,
    setCryptocurrencies,
    setLoading,
    setError,
  } = useCryptoStore();

  const [refreshing, setRefreshing] = useState(false);

  const fetchCryptoData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await CoinGeckoAPI.getMarkets(currency, 50, 1, true);
      setCryptocurrencies(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchCryptoData();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchCryptoData();
  }, [currency]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      padding: theme.spacing.md,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.border,
    },
    headerTitle: {
      ...theme.typography.h2,
      color: theme.colors.text,
    },
    headerSubtitle: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.xs,
    },
    listContainer: {
      padding: theme.spacing.md,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.lg,
    },
    errorText: {
      ...theme.typography.body,
      color: theme.colors.error,
      textAlign: 'center',
    },
  });

  if (isLoading && cryptocurrencies.length === 0) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ ...theme.typography.caption, color: theme.colors.textSecondary, marginTop: 12 }}>
          Loading market data...
        </Text>
      </View>
    );
  }

  if (error && cryptocurrencies.length === 0) {
    return (
      <View style={[styles.container, styles.errorContainer]}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Crypto Dashboard</Text>
        <Text style={styles.headerSubtitle}>
          Complete cryptocurrency market data
        </Text>
      </View>

      <FlatList
        data={cryptocurrencies}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <CryptoCard crypto={item} />}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeScreen;
