export const InstagramIcon = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <radialGradient id="ig" cx="30%" cy="107%" r="140%">
        <stop offset="0" stopColor="#FFD35C" />
        <stop offset=".25" stopColor="#FF8A2B" />
        <stop offset=".5" stopColor="#E1306C" />
        <stop offset=".78" stopColor="#A62FBF" />
        <stop offset="1" stopColor="#4F5BD5" />
      </radialGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#ig)" />
    <rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" strokeWidth="3" />
    <circle cx="24" cy="24" r="6.2" fill="none" stroke="#fff" strokeWidth="3" />
    <circle cx="32" cy="16" r="1.9" fill="#fff" />
  </svg>
);

export const WebsiteIcon = () => (
  <svg viewBox="0 0 48 48" fill="none" stroke="#1B1B1B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="24" cy="24" r="19" />
    <ellipse cx="24" cy="24" rx="8.5" ry="19" />
    <path d="M5 24h38M8 14h32M8 34h32M24 5v38" />
  </svg>
);

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path
      d="M24 3.5C12.7 3.5 3.5 12.6 3.5 23.8c0 3.9 1.1 7.6 3.1 10.7L3.7 44.5l10.3-2.7c3 1.7 6.3 2.5 10 2.5 11.3 0 20.5-9.1 20.5-20.4S35.300 3.500 24 3.500z"
      fill="#fff"
    />
    <path
      d="M24 6.500c-9.600 0-17.400 7.700-17.400 17.200 0 3.700 1.200 7.200 3.300 10l-1.900 6.200 6.500-2c2.600 1.600 5.600 2.400 8.700 2.400 9.600 0 17.400-7.700 17.400-17.200S33.600 6.500 24 6.500z"
      fill="#25D366"
    />
    <path
      d="M17.600 14.400c-.5 0-1.200.2-1.800.9-.6.700-2.300 2.200-2.300 5.300s2.300 6.100 2.600 6.500c.3.400 4.500 7.100 11.100 9.600 5.500 2.100 6.600 1.700 7.800 1.600 1.200-.1 3.800-1.600 4.300-3.100.5-1.500.5-2.800.4-3.100-.2-.3-.6-.4-1.300-.8-.7-.3-3.800-1.900-4.400-2.100-.6-.2-1-.3-1.500.3-.4.700-1.700 2.100-2 2.500-.4.400-.7.500-1.400.2-.7-.3-2.700-1-5.200-3.200-1.900-1.700-3.200-3.800-3.600-4.500-.4-.7 0-1 .3-1.400.3-.3.700-.8 1-1.200.3-.4.400-.7.600-1.100.2-.4.100-.8 0-1.100-.2-.3-1.500-3.600-2.100-4.900-.5-1.300-1.100-1.100-1.500-1.100z"
      fill="#fff"
      transform="translate(-1 -1.500) scale(1.030)"
    />
  </svg>
);

export const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.500 12h14.500" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);
