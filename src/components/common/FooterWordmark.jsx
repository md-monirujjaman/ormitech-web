// The big OrmiTech wordmark band at the foot of the footer. Decorative: the real name is already in the logo and the copyright line.
export default function FooterWordmark() {
  return (
    <div aria-hidden="true" className="relative flex items-center justify-center overflow-hidden pb-8 pt-5">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(55%_65%_at_50%_50%,rgba(225,29,72,.16)_0%,rgba(225,29,72,0)_100%)]" />
      <svg
        aria-hidden="true" focusable="false"
        viewBox="0 0 1140 155"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full max-w-[1060px] h-auto select-none pointer-events-none"
      >
        <defs>
          <linearGradient id="footerWmWhite" x1="0" y1="30" x2="0" y2="122" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="78%" stopColor="#F4F4F5" />
            <stop offset="100%" stopColor="#D4D4D8" />
          </linearGradient>
          <linearGradient id="footerWmSlash" x1="910" y1="130" x2="1105" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB7185" />
            <stop offset="42%" stopColor="#E11D48" />
            <stop offset="85%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <filter id="footerWmGlow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#E11D48" floodOpacity="0.55" />
          </filter>
        </defs>
        <path
          d="M22 72C22 46 38 34 64 34H116C116 44 108 50 96 50H64C48 50 40 57 40 72H22Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M132 82C132 108 116 120 90 120H38C38 110 46 104 58 104H90C106 104 114 97 114 82H132Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M22 82H40C40 93 44 98 52 101L36 116C26 108 22 97 22 82Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M132 72H114C114 61 110 56 102 53L118 38C128 46 132 57 132 72Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M162 34H242C260 34 272 45 272 61C272 76 261 86 244 88L274 120H250L220 88H190C196 81 206 76 218 76H238C248 76 254 70 254 62C254 54 248 50 238 50H180C169 50 162 43 162 34Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M162 56C171 56 180 63 180 74V120H162V56Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M298 120L322 34H342L364 84L348 96L330 56L316 120H298Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M368 88L392 34H412L436 120H418L402 58L382 102L368 88Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M462 34H482V120H462C462 120 462 54 462 34Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M506 34H622C622 44 614 50 602 50H526C514 50 506 44 506 34Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M555 62C565 62 573 68 573 78V120H555V62Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M648 34H754C754 44 746 50 734 50H666C655 50 648 44 648 34Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M648 69H738C738 79 730 85 718 85H648V69Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M648 104H754C754 114 746 120 734 120H648V104Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M824 34H888C888 44 880 50 868 50H824C806 50 798 60 798 77C798 94 806 104 824 104H888C888 114 880 120 868 120H824C796 120 778 104 778 77C778 50 796 34 824 34Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M916 34H936V120H916V34Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M1006 34H1026V64L1006 80V34Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M1006 94L1026 78V120H1006V94Z"
          fill="url(#footerWmWhite)"
        />
        <path
          d="M912 126C956 88 1018 44 1098 10C1044 48 982 94 940 126H912Z"
          fill="url(#footerWmSlash)"
          filter="url(#footerWmGlow)"
        />
      </svg>
    </div>
  );
}
