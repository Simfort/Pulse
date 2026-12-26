
import { Sidebar } from "./Sidebar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-[#191816] flex">
      <Sidebar />

      <main className="flex-1 min-w-0 p-7">
        {children}
      </main>
    </div>
  );
}
