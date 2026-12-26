
import { useState } from "react";

export interface MonitoringSettings {
  checkInterval: number;
  requestTimeout: number;
}

const STORAGE_KEY = "pulse-monitoring-settings";

const DEFAULT_SETTINGS: MonitoringSettings = {
  checkInterval: 60,
  requestTimeout: 10,
};

function getSettings(): MonitoringSettings {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      return {
        ...DEFAULT_SETTINGS,
        ...JSON.parse(saved),
      };
    }
  } catch {
    // Fallback to default settings
  }

  return DEFAULT_SETTINGS;
}

export function useMonitoringSettings() {
  const [settings, setSettings] = useState(getSettings);

  const updateSettings = (
    updates: Partial<MonitoringSettings>,
  ) => {
    setSettings((prev) => {
      const next = { ...prev, ...updates };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(next),
      );

      return next;
    });
  };

  return {
    settings,
    updateSettings,
  };
}
