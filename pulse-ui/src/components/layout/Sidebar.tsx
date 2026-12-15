
import {
  LayoutDashboard,
  Globe,
  ChartNoAxesCombined,
  AlertTriangle,
  Settings,
  Activity,
} from "lucide-react";

import { NavLink } from "react-router";

const navigation = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Monitors", path: "/monitors", icon: Globe },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Incidents", path: "/incidents", icon: AlertTriangle },
];

export function Sidebar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
      isActive
        ? "bg-[#D5A15C]/10 text-[#D5A15C]"
        : "text-[#A49B8F] hover:bg-[#22201D] hover:text-[#EAE4DA]"
    }`;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden h-screen sticky top-0 w-60 shrink-0 flex-col border-r border-[#37332E] bg-[#191816] px-4 py-5 md:flex lg:w-60">
        <div className="mb-10 flex items-center gap-3 px-2">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#D5A15C]">
            <Activity size={21} className="text-[#191816]" />
          </div>

          <div className="min-w-0">
            <h1 className="text-lg font-semibold tracking-tight text-[#EAE4DA]">
              Pulse
            </h1>
            <p className="text-[10px] tracking-wider text-[#716B63]">
              MONITORING SYSTEM
            </p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-[#716B63]">
            Workspace
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
              >
                <Icon size={17} className="shrink-0" />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-[#37332E] pt-4">
          <NavLink to="/settings" className={linkClass}>
            <Settings size={17} />
            Settings
          </NavLink>
        </div>

        <div className="mt-5 border-t border-[#37332E] pt-4">
          <p className="px-2 text-xs text-[#716B63]">Pulse v1.0.0</p>
        </div>
      </aside>

      {/* Mobile bottom navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[#37332E] bg-[#191816] px-1 pb-[env(safe-area-inset-bottom)] md:hidden">
        {[...navigation, { name: "Settings", path: "/settings", icon: Settings }].map(
          (item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex flex-1 flex-col items-center justify-center gap-1 py-3 text-[10px] transition ${
                    isActive
                      ? "text-[#D5A15C]"
                      : "text-[#716B63] hover:text-[#EAE4DA]"
                  }`
                }
              >
                <Icon size={20} />
                {item.name}
              </NavLink>
            );
          }
        )}
      </nav>
    </>
  );
}
