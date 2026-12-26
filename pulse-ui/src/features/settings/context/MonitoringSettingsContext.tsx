import { createContext } from "react";
import type { MonitoringSettings } from "../types";

export interface MonitoringSettingsContextValue {
  settings: MonitoringSettings;
  updateSettings: (
    updates: Partial<MonitoringSettings>
  ) => void;
}

export const MonitoringSettingsContext =
  createContext<MonitoringSettingsContextValue | null>(null);
