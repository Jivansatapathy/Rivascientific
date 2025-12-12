export default function HeadingIcon({
  width = 47,
  height = 13,
  color = "#2B4DFF",
  className = "",
}: {
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      className={`w-[${width}px] h-[${height}px] ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 47 13"
      fill="none"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.99974 12.2126L0 5.99974L6.21291 0L11.2057 5.17017H46.127V6.17017H12.1714L12.2126 6.21291L5.99974 12.2126Z"
        fill={color}
      />
    </svg>
  );
}
