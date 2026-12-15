import {
  GeneralSettings,
} from "./components/GeneralSettings";

import {
  MonitoringSettings,
} from "./components/MonitoringSettings";

import {
  AboutSettings,
} from "./components/AboutSettings";

export function Settings() {
  return (
    <div className="mx-auto max-w-250 space-y-6">
      <header>
        <h1 className="text-xl font-semibold sm:text-2xl">
          Settings
        </h1>

        <p className="mt-1 text-sm text-[#A49B8F]">
          Manage your Pulse application.
        </p>
      </header>

      <div className="space-y-5">
        <GeneralSettings />
        <MonitoringSettings />
        <AboutSettings />
      </div>
    </div>
  );
}
