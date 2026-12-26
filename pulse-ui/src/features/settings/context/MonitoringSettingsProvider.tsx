import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  DEFAULT_SETTINGS,
  type MonitoringSettings,
} from "../types";

import { MonitoringSettingsContext } from "./MonitoringSettingsContext";

const STORAGE_KEY = "pulse-monitoring-settings";

function loadSettings(): MonitoringSettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      return {
        checkInterval:
          typeof parsed.checkInterval === "number" &&
          Number.isFinite(parsed.checkInterval) &&
          parsed.checkInterval > 0
            ? parsed.checkInterval
            : DEFAULT_SETTINGS.checkInterval,

        requestTimeout:
          typeof parsed.requestTimeout === "number" &&
          Number.isFinite(parsed.requestTimeout) &&
          parsed.requestTimeout > 0
            ? parsed.requestTimeout
            : DEFAULT_SETTINGS.requestTimeout,
      };
    }
  } catch {
    // Use default settings
  }

  return DEFAULT_SETTINGS;
}

export function MonitoringSettingsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [settings, setSettings] =
    useState<MonitoringSettings>(loadSettings);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(settings)
    );
  }, [settings]);

  const updateSettings = (
    updates: Partial<MonitoringSettings>
  ) => {
    setSettings((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  return (
    <MonitoringSettingsContext.Provider
      value={{ settings, updateSettings }}
    >
      {children}
    </MonitoringSettingsContext.Provider>
  );
}
