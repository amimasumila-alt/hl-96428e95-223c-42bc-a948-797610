type Props = {
  items: string[];
  reverse?: boolean;
  className?: string;
  sep?: string;
};

export default function Marquee({ items, reverse, className = "", sep = "✕" }: Props) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`marquee ${reverse ? "rev" : ""}`}>
        {row.map((it, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="mx-6">{it}</span>
            <span className="mx-6 opacity-50">{sep}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
