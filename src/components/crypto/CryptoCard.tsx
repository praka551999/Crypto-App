import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { useThemeStore } from '../../store/useThemeStore';
import { useCryptoStore } from '../../store/useCryptoStore';
import { Cryptocurrency } from '../../types/crypto';
import { formatCurrency, formatPercentage, getChangeColor } from '../../utils/formatters';
import Sparkline from './Sparkline';

interface CryptoCardProps {
  crypto: Cryptocurrency;
}

const { width } = Dimensions.get('window');
const CARD_MARGIN = 16;
const SPARKLINE_WIDTH = 60;

const CryptoCard: React.FC<CryptoCardProps> = ({ crypto }) => {
  const { theme } = useThemeStore();
  const { currency, viewMode } = useCryptoStore();

  const changeColor = getChangeColor(
    crypto.price_change_percentage_24h,
    theme.colors.success,
    theme.colors.error,
  );

  const styles = StyleSheet.create({
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
      marginBottom: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    rank: {
      ...theme.typography.caption,
      color: theme.colors.textTertiary,
      width: 30,
      fontWeight: '600',
    },
    logo: {
      width: 32,
      height: 32,
      borderRadius: 16,
      marginRight: theme.spacing.sm,
    },
    nameContainer: {
      flex: 1,
    },
    name: {
      ...theme.typography.bodyBold,
      color: theme.colors.text,
    },
    symbol: {
      ...theme.typography.small,
      color: theme.colors.textSecondary,
      textTransform: 'uppercase',
    },
    rightSection: {
      alignItems: 'flex-end',
    },
    price: {
      ...theme.typography.bodyBold,
      color: theme.colors.text,
    },
    change: {
      ...theme.typography.caption,
      color: changeColor,
      fontWeight: '600',
    },
    detailsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: theme.spacing.md,
      paddingTop: theme.spacing.md,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
    },
    detailItem: {
      flex: 1,
    },
    detailLabel: {
      ...theme.typography.small,
      color: theme.colors.textSecondary,
      marginBottom: 4,
    },
    detailValue: {
      ...theme.typography.caption,
      color: theme.colors.text,
      fontWeight: '600',
    },
    sparklineContainer: {
      marginLeft: theme.spacing.sm,
    },
  });

  const renderCompactView = () => (
    <View style={styles.row}>
      <View style={styles.leftSection}>
        <Text style={styles.rank}>{crypto.market_cap_rank}</Text>
        <Image source={{ uri: crypto.image }} style={styles.logo} />
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{crypto.name}</Text>
          <Text style={styles.symbol}>{crypto.symbol}</Text>
        </View>
      </View>
      <View style={styles.rightSection}>
        <Text style={styles.price}>{formatCurrency(crypto.current_price, currency)}</Text>
        <Text style={styles.change}>
          {formatPercentage(crypto.price_change_percentage_24h)}
        </Text>
      </View>
    </View>
  );

  const renderStandardView = () => (
    <>
      <View style={styles.row}>
        <View style={styles.leftSection}>
          <Text style={styles.rank}>{crypto.market_cap_rank}</Text>
          <Image source={{ uri: crypto.image }} style={styles.logo} />
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{crypto.name}</Text>
            <Text style={styles.symbol}>{crypto.symbol}</Text>
          </View>
        </View>
        {crypto.sparkline_in_7d && (
          <View style={styles.sparklineContainer}>
            <Sparkline
              data={crypto.sparkline_in_7d.price}
              width={SPARKLINE_WIDTH}
              height={40}
              color={changeColor}
            />
          </View>
        )}
        <View style={styles.rightSection}>
          <Text style={styles.price}>{formatCurrency(crypto.current_price, currency)}</Text>
          <Text style={styles.change}>
            {formatPercentage(crypto.price_change_percentage_24h)}
          </Text>
        </View>
      </View>
    </>
  );

  const renderDetailedView = () => (
    <>
      {renderStandardView()}
      <View style={styles.detailsRow}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Market Cap</Text>
          <Text style={styles.detailValue}>
            ${(crypto.market_cap / 1e9).toFixed(2)}B
          </Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Volume (24h)</Text>
          <Text style={styles.detailValue}>
            ${(crypto.total_volume / 1e9).toFixed(2)}B
          </Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>24h High</Text>
          <Text style={styles.detailValue}>{formatCurrency(crypto.high_24h, currency)}</Text>
        </View>
      </View>
    </>
  );

  const renderContent = () => {
    switch (viewMode) {
      case 'compact':
        return renderCompactView();
      case 'detailed':
        return renderDetailedView();
      default:
        return renderStandardView();
    }
  };

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7}>
      {renderContent()}
    </TouchableOpacity>
  );
};

export default CryptoCard;
