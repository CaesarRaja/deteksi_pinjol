import { Suspense } from "react";
import { requireUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";

function ShellFallback() {
  return (
    <div className="min-h-screen grid place-items-center bg-background">
      <div className="flex items-center gap-3 text-on-surface-variant">
        <span className="material-symbols-outlined animate-spin">
          progress_activity
        </span>
        <span className="text-sm">Memuat sesi Anda…</span>
      </div>
    </div>
  );
}

async function AuthenticatedShell({ children }: { children: React.ReactNode }) {
  const pengguna = await requireUser();
  return <AppShell pengguna={pengguna}>{children}</AppShell>;
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}
