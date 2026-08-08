export function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center mb-3">
      <span className="text-xs font-semibold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
        {children}
      </span>
    </div>
  );
}
