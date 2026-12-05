export function PageHeader({
  kode,
  badge,
  title,
  description,
  children,
}: {
  kode: string;
  badge?: string;
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-12 gap-4 items-end mb-6">
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-widest text-secondary bg-secondary-fixed">
            {kode}
          </span>
          {badge && (
            <>
              <span className="text-on-surface-variant text-[10px]">•</span>
              <span className="text-[10px] text-on-surface-variant">
                {badge}
              </span>
            </>
          )}
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-[32px] leading-tight sm:leading-10 tracking-tight text-primary">
          {title}
        </h1>
        <p className="text-sm sm:text-base leading-6 text-on-surface-variant max-w-2xl">
          {description}
        </p>
      </div>
      {children && (
        <div className="col-span-12 lg:col-span-4 flex justify-start lg:justify-end">
          {children}
        </div>
      )}
    </div>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-surface-container-lowest rounded-xl shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  label,
  title,
  icon,
  right,
}: {
  label?: string;
  title: string;
  icon?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 mb-4">
      <div>
        {label && (
          <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary">
            {label}
          </span>
        )}
        <h2 className="font-display font-semibold text-lg text-primary mt-0.5">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-2">
        {right}
        {icon && (
          <div className="w-9 h-9 rounded-lg bg-primary-fixed flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary text-[18px]">
              {icon}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function StatusPill({
  status,
  small = false,
}: {
  status:
    | "Legal"
    | "Ilegal"
    | "Tidak Terdaftar"
    | "Menunggu Verifikasi"
    | "Terverifikasi"
    | "Belum Terverifikasi";
  small?: boolean;
}) {
  const ok = status === "Legal" || status === "Terverifikasi";
  const menunggu = status === "Menunggu Verifikasi";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium ${
        small ? "text-[10px]" : "text-xs"
      } ${
        ok
          ? "bg-tertiary-fixed text-on-tertiary-fixed"
          : menunggu
            ? "bg-secondary-fixed text-on-secondary-fixed"
            : "bg-error-container text-on-error-container"
      }`}
    >
      <span className="material-symbols-outlined text-[14px]">
        {ok ? "verified" : menunggu ? "schedule" : "gpp_maybe"}
      </span>
      {status}
    </span>
  );
}

export function Field({
  label,
  hint,
  error,
  icon,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  icon?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <label className="text-[13px] font-medium text-on-surface">{label}</label>
        {hint && (
          <span className="text-[10px] text-on-surface-variant">{hint}</span>
        )}
      </div>
      <div className="relative flex items-center">
        {icon && (
          <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[18px] pointer-events-none">
            {icon}
          </span>
        )}
        {children}
      </div>
      {error && (
        <p className="text-[11px] text-error flex items-center gap-1">
          <span className="material-symbols-outlined text-[13px]">error</span>
          {error}
        </p>
      )}
    </div>
  );
}

export const inputClass =
  "w-full bg-surface-container-low text-on-surface text-sm rounded-xl px-3.5 py-3 focus:outline-none focus:bg-surface-container-lowest focus:ring-1 focus:ring-secondary transition-all placeholder:text-on-surface-variant/60";

export function EmptyState({
  icon = "inbox",
  title,
  description,
  action,
}: {
  icon?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-14 px-4">
      <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center mb-3">
        <span className="material-symbols-outlined text-on-surface-variant text-[28px]">
          {icon}
        </span>
      </div>
      <h3 className="font-display font-semibold text-primary">{title}</h3>
      <p className="text-sm text-on-surface-variant mt-1 max-w-sm">
        {description}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
