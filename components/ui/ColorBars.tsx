/** The five brand colour bars. Decorative; `className` decides size and motion (see globals.css). */
export default function ColorBars({ className = '' }: { className?: string }) {
  return (
    <div className={`bars ${className}`} aria-hidden="true">
      <i /><i /><i /><i /><i />
    </div>
  );
}
