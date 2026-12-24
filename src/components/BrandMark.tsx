export default function BrandMark({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="48" height="44" viewBox="0 0 48 44" aria-hidden="true">
      <path
        fill={color}
        d="M24 1C19 9 2 17 2 27a10 10 0 0 0 18 6c0 3-2 7-5 9h18c-3-2-5-6-5-9a10 10 0 0 0 18-6C46 17 29 9 24 1Z"
      />
      <path fill="#080e18" d="m6 29 10-13 3 4 6-10 15 19-9-6-6-7-8 13 1-5-2-3Z" />
    </svg>
  );
}
