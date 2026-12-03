import React, { useId } from "react";
import { LOOK, NAIL_PATH } from "./data";

interface NailArtSvgProps {
  styleName: string;
  className?: string;
}

export function NailArtSvg({ styleName, className = "" }: NailArtSvgProps) {
  const reactId = useId().replace(/:/g, "_");
  const [a, b] = LOOK[styleName] || ["#e9c3b0", "#c8917c"];
  const isChrome = styleName === "chrome";

  let d: React.ReactNode = null;
  if (styleName === "french") {
    d = <path d="M0 0H100V70Q50 30 0 70Z" fill="#fffaf5" />;
  } else if (styleName === "microfrench") {
    d = (
      <path
        d="M10 58Q50 12 90 58"
        fill="none"
        stroke="#6d1530"
        strokeWidth="5"
      />
    );
  } else if (styleName === "swirl") {
    d = (
      <>
        <path
          d="M-5 150C40 110 20 70 70 55S95 20 75 0"
          fill="none"
          stroke="#7a1733"
          strokeWidth="13"
        />
        <path
          d="M0 185C60 150 45 105 105 92"
          fill="none"
          stroke="#fff8f2"
          strokeWidth="7"
        />
      </>
    );
  } else if (styleName === "dots") {
    const dots = [
      [30, 45],
      [66, 70],
      [38, 100],
      [70, 128],
      [32, 150],
      [62, 178],
      [55, 28],
    ];
    d = (
      <>
        {dots.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="7" fill="#7a1733" />
        ))}
      </>
    );
  } else if (styleName === "gold") {
    d = (
      <>
        <path d="M0 205L100 120V150L25 215Z" fill="#fff4d2" opacity="0.6" />
        <path d="M0 188L100 105" stroke="#fff" strokeWidth="1.5" />
      </>
    );
  } else if (styleName === "bridal") {
    const rotations = [0, 72, 144, 216, 288];
    const pearls = [
      [30, 184],
      [43, 190],
      [57, 190],
      [70, 184],
      [66, 160],
      [34, 160],
    ];
    d = (
      <>
        {rotations.map((r, i) => (
          <ellipse
            key={i}
            cx="50"
            cy="132"
            rx="7"
            ry="16"
            fill="#fff"
            opacity="0.92"
            transform={`rotate(${r} 50 150)`}
          />
        ))}
        <circle cx="50" cy="150" r="6" fill="#d9b56a" />
        {pearls.map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.5" fill="#fff" />
        ))}
      </>
    );
  }

  return (
    <svg viewBox="0 0 100 210" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`grad_${reactId}`} x1="0" y1="0" x2="1" y2="0">
          {isChrome ? (
            <>
              <stop offset="0" stopColor="#83718f" />
              <stop offset="0.22" stopColor="#fff" />
              <stop offset="0.42" stopColor="#d8a9c0" />
              <stop offset="0.6" stopColor="#fdf3ee" />
              <stop offset="0.78" stopColor="#9a8fb5" />
              <stop offset="1" stopColor="#f3d3d9" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor={b} />
              <stop offset="0.45" stopColor={a} />
              <stop offset="1" stopColor={b} />
            </>
          )}
        </linearGradient>
        <clipPath id={`clip_${reactId}`}>
          <path d={NAIL_PATH} />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip_${reactId})`}>
        <path d={NAIL_PATH} fill={`url(#grad_${reactId})`} />
        {d}
        <path
          d="M18 100Q22 30 50 12"
          stroke="#fff"
          strokeWidth="4"
          fill="none"
          opacity="0.55"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function NailDuo({
  artA,
  artB,
  className = "",
}: {
  artA: string;
  artB: string;
  className?: string;
}) {
  return (
    <div className={`duo ${className}`} aria-hidden="true">
      <div className="nail a">
        <NailArtSvg styleName={artA} />
      </div>
      <div className="nail b">
        <NailArtSvg styleName={artB} />
      </div>
    </div>
  );
}
