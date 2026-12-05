import Image from "next/image";

export function AuthVisual({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="relative hidden lg:block overflow-hidden bg-secondary">
      <Image
        src="/images/login-illustration.svg"
        alt="Ilustrasi keamanan pinjaman online"
        fill
        priority
        unoptimized
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-8">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-tertiary-fixed">
          PinjolLegal
        </span>
        <h2 className="font-display font-bold text-2xl text-on-primary mt-1">
          {title}
        </h2>
        <p className="text-sm text-primary-fixed mt-2 max-w-xs">{description}</p>
      </div>
    </div>
  );
}
