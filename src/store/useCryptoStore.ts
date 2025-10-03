import { create } from 'zustand';
import { Cryptocurrency, Currency, ViewMode } from '../types/crypto';

interface CryptoStore {
  cryptocurrencies: Cryptocurrency[];
  isLoading: boolean;
  error: string | null;
  currency: Currency;
  viewMode: ViewMode;
  watchlist: string[];

  setCryptocurrencies: (cryptos: Cryptocurrency[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrency: (currency: Currency) => void;
  setViewMode: (mode: ViewMode) => void;
  addToWatchlist: (id: string) => void;
  removeFromWatchlist: (id: string) => void;
  isInWatchlist: (id: string) => boolean;
}

export const useCryptoStore = create<CryptoStore>((set, get) => ({
  cryptocurrencies: [],
  isLoading: false,
  error: null,
  currency: 'usd',
  viewMode: 'standard',
  watchlist: [],

  setCryptocurrencies: cryptos => set({ cryptocurrencies: cryptos }),

  setLoading: loading => set({ isLoading: loading }),

  setError: error => set({ error }),

  setCurrency: currency => set({ currency }),

  setViewMode: mode => set({ viewMode: mode }),

  addToWatchlist: id =>
    set(state => ({
      watchlist: [...state.watchlist, id],
    })),

  removeFromWatchlist: id =>
    set(state => ({
      watchlist: state.watchlist.filter(item => item !== id),
    })),

  isInWatchlist: id => get().watchlist.includes(id),
}));
