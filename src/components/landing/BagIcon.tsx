export function BagIcon() {
  return (
    <svg className="pain-bag" width="44" height="44" viewBox="0 0 64 64" aria-hidden="true">
      <path
        className="bag-handle"
        d="M15 22c0-7.2 4.6-12 11.2-12S37.4 14.8 37.4 22"
      />
      <path
        fill="#48141b"
        d="M8.5 21.5h31.2c1.3 0 2.3 1 2.3 2.3v23.4c0 1.4-1.1 2.5-2.5 2.5H11c-1.4 0-2.5-1.1-2.5-2.5V23.8c0-1.3 1-2.3 2.5-2.3Z"
      />
      <path
        fill="#48141b"
        stroke="var(--card)"
        strokeWidth="2.4"
        d="M24.2 28.2h29.4c1.5 0 2.6 1.3 2.4 2.8L53.2 54c-.2 1.6-1.6 2.8-3.2 2.8H27.4c-1.6 0-3-1.2-3.2-2.8L21.4 31c-.2-1.5.9-2.8 2.8-2.8Z"
      />
      <path className="bag-handle" d="M32.4 33.6v4.6a7.6 7.6 0 0 0 15.2 0v-4.6" />
    </svg>
  );
}
