import React from "react"
/** Falling petals + sparkles (start after the gate opens) and the petal "burst" used for celebrations. */
export default function Petals({ started, bursts }) {
  return (
    <div id="petals">
      {started && (
        <>
          {Array.from({ length: 16 }, (_, i) => (
            <i
              key={'p' + i}
              className={'petal' + (i % 3 ? '' : ' g')}
              style={{
                left: `${(i * 6.3) % 100}%`,
                '--t': `${12 + (i % 6) * 2}s`,
                '--d': `${-(i * 1.7).toFixed(1)}s`,
                '--rgw-turn': `${i % 2 ? 540 : -540}deg`,
                transform: `scale(${0.7 + (i % 4) * 0.2})`,
              }}
            />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <i
              key={'t' + i}
              className="tw"
              style={{
                left: `${(i * 47 + 11) % 96}%`,
                top: `${(i * 29 + 7) % 90}%`,
                '--t': `${2.6 + (i % 4)}s`,
                '--d': `${(i * 0.37).toFixed(2)}s`,
              }}
            />
          ))}
        </>
      )}
      {bursts.map((b) => (
        <i
          key={b.id}
          className={'petal' + (b.gold ? ' g' : '')}
          style={{
            left: `${b.left}%`,
            '--t': `${b.t}s`,
            '--d': `${b.d}s`,
            '--rgw-turn': `${b.turn}deg`,
            animationIterationCount: 1,
            animationFillMode: 'forwards',
          }}
        />
      ))}
    </div>
  );
}
