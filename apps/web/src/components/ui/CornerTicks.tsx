const CORNERS = [
  "top-0 left-0 border-t border-l",
  "top-0 right-0 border-t border-r",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
];

/** HUD-style corner brackets for framed panels. Parent must be relative. */
export function CornerTicks({ color = "border-plasma/50" }: { color?: string }) {
  return (
    <>
      {CORNERS.map((corner) => (
        <span
          key={corner}
          aria-hidden
          className={`pointer-events-none absolute h-3 w-3 ${color} ${corner}`}
        />
      ))}
    </>
  );
}
