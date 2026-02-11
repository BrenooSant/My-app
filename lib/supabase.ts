import "react-native-url-polyfill/auto";

import * as FileSystem from "expo-file-system/legacy";
import { Platform } from "react-native";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

const SESSION_FILE_PATH = `${FileSystem.documentDirectory}supabase-session.json`;

const fileStorage = {
  getItem: async (key: string) => {
    try {
      const raw = await FileSystem.readAsStringAsync(SESSION_FILE_PATH);
      const store = JSON.parse(raw || "{}");
      return store[key] ?? null;
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string) => {
    let store: Record<string, string> = {};

    try {
      const raw = await FileSystem.readAsStringAsync(SESSION_FILE_PATH);
      store = JSON.parse(raw || "{}");
    } catch {
      store = {};
    }

    store[key] = value;

    await FileSystem.writeAsStringAsync(
      SESSION_FILE_PATH,
      JSON.stringify(store),
      { encoding: FileSystem.EncodingType.UTF8 }
    );
  },
  removeItem: async (key: string) => {
    try {
      const raw = await FileSystem.readAsStringAsync(SESSION_FILE_PATH);
      const store = JSON.parse(raw || "{}");
      delete store[key];

      await FileSystem.writeAsStringAsync(
        SESSION_FILE_PATH,
        JSON.stringify(store),
        { encoding: FileSystem.EncodingType.UTF8 }
      );
    } catch {
      // arquivo ainda não existe
    }
  },
};

const webStorage = {
  getItem: async (key: string) => {
    if (typeof localStorage === "undefined") return null;
    return localStorage.getItem(key);
  },
  setItem: async (key: string, value: string) => {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(key, value);
  },
  removeItem: async (key: string) => {
    if (typeof localStorage === "undefined") return;
    localStorage.removeItem(key);
  },
};

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: Platform.OS === "web" ? webStorage : fileStorage,
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});
