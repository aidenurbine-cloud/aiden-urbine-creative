// the AU stamp. id has to be unique on the page because the ring text uses a path by id.
export default function Stamp({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <path id={id} d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="currentColor" strokeWidth="1" />
      <text fontFamily="var(--f-sans), sans-serif" fontSize="8.6" fontWeight="600" letterSpacing="1.4" fill="currentColor">
        <textPath textLength="286" lengthAdjust="spacingAndGlyphs" href={`#${id}`}>
          AIDEN URBINE CREATIVE · MISSOULA, MONTANA ·
        </textPath>
      </text>
      <text x="60" y="71" textAnchor="middle" fontFamily="var(--f-display)" fontSize="32" fill="currentColor">
        AU
      </text>
    </svg>
  );
}
