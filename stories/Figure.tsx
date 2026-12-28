export function Figure({
  count = 32,
  shape = "ellipse",
  offset = 12,
  ink = "currentColor",
  width = 2,
}: {
  count?: number;
  shape?: string;
  offset?: number;
  ink?: string;
  width?: number;
}) {
  return (
    <g stroke={ink} strokeWidth={width} fill="none">
      {Array.from({ length: count }, (_, i) => (
        <g
          key={i}
          transform={
            "rotate(" + (i * 360) / count + ") translate(" + offset + " 0)"
          }
        >
          {shape === "ellipse" ? (
            <ellipse cx="62" rx="118" ry="56" />
          ) : (
            <rect x="-50" y="-56" width="212" height="112" />
          )}
        </g>
      ))}
    </g>
  );
}
