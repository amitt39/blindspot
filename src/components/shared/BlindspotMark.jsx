export default function BlindspotMark({ className = "size-6" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path
        fillRule="evenodd"
        d="M12 0a12 12 0 1 0 0 24 12 12 0 1 0 0-24Zm3 4.5a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z"
      />
    </svg>
  );
}
