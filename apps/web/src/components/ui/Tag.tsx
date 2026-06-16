export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="label inline-block rounded-full border border-wire bg-void/60 px-3 py-1 !text-[0.65rem] !text-ghost">
      {children}
    </span>
  );
}
