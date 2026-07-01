type IconPlaceholderProps = {
  label: string;
  variant: "calm" | "meditation" | "aroma" | "ritual";
};

const paths = {
  calm: "M12 6c3.6 0 6.8 2.2 8.1 5.5-1.3 3.3-4.5 5.5-8.1 5.5s-6.8-2.2-8.1-5.5C5.2 8.2 8.4 6 12 6Zm0 3.4a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2Z",
  meditation:
    "M12 4.2c1.2 1.4 1.8 2.7 1.8 4 0 1.4-.6 2.6-1.8 3.6-1.2-1-1.8-2.2-1.8-3.6 0-1.3.6-2.6 1.8-4Zm-6.5 12c2.1-.9 4.3-.9 6.5 0 2.2-.9 4.4-.9 6.5 0M7.4 19.8h9.2",
  aroma:
    "M8.3 17.5c-1.2-1.4-.9-2.8.8-4.1 1.8-1.4 1.9-2.9.4-4.5m5.2 8.6c-1.2-1.4-.9-2.8.8-4.1 1.8-1.4 1.9-2.9.4-4.5M6 20.2h12",
  ritual:
    "M12 3.8 15.1 9l5.9 1.3-4 4.5.6 6-5.6-2.4-5.6 2.4.6-6-4-4.5L8.9 9 12 3.8Z"
};

export function IconPlaceholder({ label, variant }: IconPlaceholderProps) {
  return (
    <span className="grid h-12 w-12 place-items-center rounded-full border border-agar-gold/35 bg-agar-gold/10 text-agar-gold">
      <svg
        aria-hidden="true"
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={paths[variant]}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.4"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
