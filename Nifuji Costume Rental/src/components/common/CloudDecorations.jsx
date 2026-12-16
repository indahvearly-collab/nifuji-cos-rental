import React from 'react';

export function CloudShape({ className = 'w-24 h-14 text-white/80' }) {
  return (
    <svg
      viewBox="0 0 120 68"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M26 58C14.9543 58 6 49.0457 6 38C6 28.0825 13.2187 19.8527 22.6902 18.268C25.8148 7.70244 35.5957 0 47.1739 0C58.1337 0 67.4793 6.91544 71.0933 16.6152C74.0888 15.1666 77.4508 14.3478 81 14.3478C93.7025 14.3478 104 24.6453 104 37.3478C104 37.812 103.986 38.273 103.959 38.7305C110.892 40.4278 116 46.6788 116 54.1304C116 56.2675 114.268 58 112.13 58H26Z" />
    </svg>
  );
}

export function SparkleIcon({ className = 'w-5 h-5 text-sky-accent' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  );
}

export function BangkaMapIllustration({ className = 'w-full max-w-xs' }) {
  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi Peta Pulau Bangka - Pangkalpinang"
    >
      {/* Ocean ripple background */}
      <rect width="280" height="220" rx="28" fill="#EEF7FE" />
      <circle cx="145" cy="112" r="88" fill="#D6ECFA" fillOpacity="0.6" />
      <circle cx="145" cy="112" r="65" stroke="#A9D6F5" strokeWidth="2" strokeDasharray="6 6" />

      {/* Stylized Bangka Island silhouette */}
      <path
        d="M84 62C95 52 114 48 124 58C134 68 148 70 162 76C174 81 182 96 184 110C186 124 198 134 196 148C194 162 178 176 164 176C150 176 140 164 128 158C116 152 104 140 96 124C88 108 70 98 68 82C66 72 74 68 84 62Z"
        fill="#A9D6F5"
        stroke="#4A9AD4"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Highlight inner island glow */}
      <path
        d="M96 74C104 68 116 66 124 73C132 80 144 83 154 88C164 93 170 104 171 114C172 125 180 134 178 144C176 154 166 162 156 160C146 158 138 148 128 143C118 138 109 128 102 116C95 104 84 96 84 85C84 79 90 78 96 74Z"
        fill="#F8FCFF"
        fillOpacity="0.55"
      />

      {/* Pangkalpinang Pin */}
      <g transform="translate(152, 92)">
        <circle cx="0" cy="18" r="10" fill="#78B9E8" fillOpacity="0.35" />
        <path
          d="M0 -14C-8.284 -14 -15 -7.284 -15 1C-15 11.25 0 22 0 22C0 22 15 11.25 15 1C15 -7.284 8.284 -14 0 -14Z"
          fill="#34495E"
        />
        <circle cx="0" cy="0" r="5.5" fill="#A9D6F5" />
      </g>

      {/* Label pill */}
      <rect x="86" y="182" width="108" height="24" rx="12" fill="#FFFFFF" stroke="#A9D6F5" strokeWidth="1.5" />
      <text
        x="140"
        y="198"
        textAnchor="middle"
        fill="#34495E"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Quicksand, sans-serif"
      >
        Pangkalpinang • Bangka
      </text>

      {/* Cute clouds */}
      <circle cx="48" cy="48" r="10" fill="#FFFFFF" />
      <circle cx="58" cy="45" r="12" fill="#FFFFFF" />
      <circle cx="68" cy="49" r="9" fill="#FFFFFF" />
      <circle cx="218" cy="64" r="9" fill="#FFFFFF" />
      <circle cx="228" cy="61" r="11" fill="#FFFFFF" />
      <circle cx="238" cy="65" r="8" fill="#FFFFFF" />
    </svg>
  );
}
