import axios from 'axios';
import { Cryptocurrency, MarketData, Currency } from '../types/crypto';

const BASE_URL = 'https://api.coingecko.com/api/v3';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export class CoinGeckoAPI {
  /**
   * Fetch list of cryptocurrencies with market data
   * @param currency - Currency to display prices in (usd, eur)
   * @param perPage - Number of results per page (max 250)
   * @param page - Page number
   * @param includeSparkline - Include 7-day sparkline data
   */
  static async getMarkets(
    currency: Currency = 'usd',
    perPage: number = 100,
    page: number = 1,
    includeSparkline: boolean = true,
  ): Promise<Cryptocurrency[]> {
    try {
      const response = await apiClient.get<Cryptocurrency[]>('/coins/markets', {
        params: {
          vs_currency: currency,
          order: 'market_cap_desc',
          per_page: perPage,
          page,
          sparkline: includeSparkline,
          price_change_percentage: '24h',
        },
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching markets:', error);
      throw new Error('Failed to fetch cryptocurrency data');
    }
  }

  /**
   * Fetch detailed data for a specific cryptocurrency
   * @param id - Cryptocurrency ID (e.g., 'bitcoin', 'ethereum')
   */
  static async getCoinDetails(id: string): Promise<any> {
    try {
      const response = await apiClient.get(`/coins/${id}`, {
        params: {
          localization: false,
          tickers: false,
          market_data: true,
          community_data: false,
          developer_data: false,
        },
      });

      return response.data;
    } catch (error) {
      console.error(`Error fetching details for ${id}:`, error);
      throw new Error(`Failed to fetch details for ${id}`);
    }
  }

  /**
   * Fetch market chart data for a specific cryptocurrency
   * @param id - Cryptocurrency ID
   * @param currency - Currency to display prices in
   * @param days - Number of days (1, 7, 14, 30, 90, 180, 365, max)
   */
  static async getMarketChart(
    id: string,
    currency: Currency = 'usd',
    days: number | 'max' = 7,
  ): Promise<MarketData> {
    try {
      const response = await apiClient.get<MarketData>(`/coins/${id}/market_chart`, {
        params: {
          vs_currency: currency,
          days,
        },
      });

      return response.data;
    } catch (error) {
      console.error(`Error fetching market chart for ${id}:`, error);
      throw new Error(`Failed to fetch chart data for ${id}`);
    }
  }

  /**
   * Search for cryptocurrencies
   * @param query - Search query
   */
  static async searchCoins(query: string): Promise<any> {
    try {
      const response = await apiClient.get('/search', {
        params: { query },
      });

      return response.data;
    } catch (error) {
      console.error('Error searching coins:', error);
      throw new Error('Failed to search cryptocurrencies');
    }
  }

  /**
   * Get trending cryptocurrencies
   */
  static async getTrending(): Promise<any> {
    try {
      const response = await apiClient.get('/search/trending');
      return response.data;
    } catch (error) {
      console.error('Error fetching trending coins:', error);
      throw new Error('Failed to fetch trending cryptocurrencies');
    }
  }
}
