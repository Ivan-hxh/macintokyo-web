export function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Precision anodized chassis silhouette */}
      <rect x="2" y="2" width="32" height="32" rx="9" fill="#161614" />
      <rect x="3.5" y="3.5" width="29" height="29" rx="7.5" stroke="#FCFBF7" strokeOpacity="0.14" />
      {/* Mac mini front ports abstraction */}
      <rect x="10" y="22.5" width="5" height="2.4" rx="1.2" fill="#FCFBF7" fillOpacity="0.88" />
      <rect x="16.8" y="22.5" width="5" height="2.4" rx="1.2" fill="#FCFBF7" fillOpacity="0.88" />
      {/* Japanese vermilion residential signal pinpoint */}
      <circle cx="25.8" cy="11.2" r="3.2" fill="#C84B31" />
      <circle cx="25.8" cy="11.2" r="5.5" stroke="#C84B31" strokeOpacity="0.35" strokeWidth="1" />
    </svg>
  )
}
