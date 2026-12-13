type PixelRect = [number, number, number, number, string, number?];

const stars: PixelRect[] = [
  [40, 44, 4, 4, "#f5f8f0", 0.75],
  [96, 30, 3, 3, "#f5f8f0", 0.75],
  [150, 60, 4, 4, "#f5f8f0", 0.75],
  [300, 36, 3, 3, "#f5f8f0", 0.75],
  [352, 70, 4, 4, "#f5f8f0", 0.75],
  [452, 52, 3, 3, "#f5f8f0", 0.75],
  [478, 110, 3, 3, "#f5f8f0", 0.75],
  [70, 110, 3, 3, "#f5f8f0", 0.75],
  [210, 26, 4, 4, "#f5f8f0", 0.75],
  [420, 26, 4, 4, "#f5f8f0", 0.75],
];

const moon: PixelRect[] = [
  [392, 52, 56, 10, "#e9f2c9", 0.9],
  [384, 62, 72, 10, "#e9f2c9", 0.9],
  [378, 72, 84, 18, "#e9f2c9", 0.9],
  [384, 90, 72, 10, "#e9f2c9", 0.9],
  [392, 100, 56, 10, "#e9f2c9", 0.9],
];

const peaks: PixelRect[] = [
  [148, 170, 44, 20, "#3a6b48"],
  [126, 190, 88, 20, "#3a6b48"],
  [104, 210, 132, 20, "#2b5238"],
  [82, 230, 176, 20, "#2b5238"],
  [38, 270, 264, 20, "#2b5238"],
  [60, 250, 220, 20, "#2b5238"],
  [16, 290, 308, 20, "#2b5238"],
  [406, 226, 48, 16, "#234230"],
  [388, 242, 84, 16, "#234230"],
  [370, 258, 120, 16, "#234230"],
  [352, 274, 156, 16, "#234230"],
  [334, 290, 192, 16, "#234230"],
];

const ground: PixelRect[] = [
  [0, 310, 520, 142, "#12211a"],
  [0, 352, 520, 12, "#1d3428"],
];

const pebbles: PixelRect[] = [
  [18, 356, 10, 4, "#31513c"],
  [76, 356, 10, 4, "#31513c"],
  [134, 356, 10, 4, "#31513c"],
  [192, 356, 10, 4, "#31513c"],
  [250, 356, 10, 4, "#31513c"],
  [308, 356, 10, 4, "#31513c"],
  [366, 356, 10, 4, "#31513c"],
  [424, 356, 10, 4, "#31513c"],
  [482, 356, 10, 4, "#31513c"],
];

const tent: PixelRect[] = [
  [124, 266, 88, 8, "#ff8a5b"],
  [132, 258, 72, 8, "#ff8a5b"],
  [140, 250, 56, 8, "#ff8a5b"],
  [148, 242, 40, 8, "#ff8a5b"],
  [124, 274, 88, 36, "#e07347"],
  [152, 288, 32, 22, "#2a1b16"],
];

const fire: PixelRect[] = [
  [292, 302, 34, 8, "#5c4433"],
  [300, 292, 18, 12, "#ff8a5b"],
  [306, 286, 8, 8, "#ffc24b"],
];

const walkerA: PixelRect[] = [
  [72, 248, 16, 4, "#c9f26a"],
  [68, 252, 24, 4, "#c9f26a"],
  [64, 256, 32, 4, "#c9f26a"],
  [64, 260, 4, 4, "#101a14"],
  [68, 260, 24, 4, "#f3c9a2"],
  [92, 260, 4, 4, "#101a14"],
  [64, 264, 4, 4, "#101a14"],
  [68, 264, 4, 4, "#f3c9a2"],
  [72, 264, 4, 4, "#101a14"],
  [76, 264, 8, 4, "#f3c9a2"],
  [84, 264, 4, 4, "#101a14"],
  [88, 264, 4, 4, "#f3c9a2"],
  [92, 264, 4, 4, "#101a14"],
  [64, 268, 4, 4, "#101a14"],
  [68, 268, 8, 4, "#f3c9a2"],
  [76, 268, 8, 4, "#101a14"],
  [84, 268, 8, 4, "#f3c9a2"],
  [92, 268, 4, 4, "#101a14"],
  [60, 272, 4, 12, "#101a14"],
  [64, 272, 32, 12, "#ff8a5b"],
  [96, 272, 4, 12, "#101a14"],
  [64, 284, 4, 4, "#101a14"],
  [68, 284, 24, 4, "#ff8a5b"],
  [92, 284, 4, 4, "#101a14"],
  [64, 288, 4, 4, "#101a14"],
  [68, 288, 24, 4, "#3f5d6e"],
  [92, 288, 4, 4, "#101a14"],
  [64, 292, 4, 4, "#101a14"],
  [68, 292, 8, 4, "#3f5d6e"],
  [76, 292, 8, 4, "#101a14"],
  [84, 292, 8, 4, "#3f5d6e"],
  [92, 292, 4, 4, "#101a14"],
  [64, 296, 4, 8, "#101a14"],
  [68, 296, 8, 8, "#e8e2d2"],
  [76, 296, 4, 8, "#101a14"],
  [84, 296, 4, 8, "#101a14"],
  [88, 296, 8, 8, "#e8e2d2"],
  [96, 296, 4, 8, "#101a14"],
];

const walkerB: PixelRect[] = [
  [408, 248, 16, 4, "#c9f26a"],
  [404, 252, 24, 4, "#c9f26a"],
  [400, 256, 32, 4, "#c9f26a"],
  [400, 260, 4, 4, "#101a14"],
  [404, 260, 24, 4, "#f3c9a2"],
  [428, 260, 4, 4, "#101a14"],
  [400, 264, 4, 4, "#101a14"],
  [404, 264, 4, 4, "#f3c9a2"],
  [408, 264, 4, 4, "#101a14"],
  [412, 264, 8, 4, "#f3c9a2"],
  [420, 264, 4, 4, "#101a14"],
  [424, 264, 4, 4, "#f3c9a2"],
  [428, 264, 4, 4, "#101a14"],
  [400, 268, 4, 4, "#101a14"],
  [404, 268, 8, 4, "#f3c9a2"],
  [412, 268, 8, 4, "#101a14"],
  [420, 268, 8, 4, "#f3c9a2"],
  [428, 268, 4, 4, "#101a14"],
  [396, 272, 4, 12, "#101a14"],
  [400, 272, 32, 12, "#ff8a5b"],
  [432, 272, 4, 12, "#101a14"],
  [400, 284, 4, 4, "#101a14"],
  [404, 284, 24, 4, "#ff8a5b"],
  [428, 284, 4, 4, "#101a14"],
  [400, 288, 4, 8, "#101a14"],
  [404, 288, 24, 8, "#3f5d6e"],
  [428, 288, 4, 8, "#101a14"],
  [404, 296, 4, 8, "#101a14"],
  [408, 296, 16, 8, "#e8e2d2"],
  [424, 296, 4, 8, "#101a14"],
];

function Pixels({ rects }: { rects: PixelRect[] }) {
  return (
    <>
      {rects.map(([x, y, w, h, fill, opacity], index) => (
        <rect
          key={index}
          x={x}
          y={y}
          width={w}
          height={h}
          fill={fill}
          opacity={opacity}
        />
      ))}
    </>
  );
}

export function HeroDiorama() {
  return (
    <svg
      viewBox="0 0 523 455"
      width={523}
      height={455}
      aria-hidden="true"
      className="h-auto w-full"
    >
      <defs>
        <clipPath id="hero-diorama-clip">
          <rect width={520} height={452} rx={4} />
        </clipPath>
        <linearGradient
          id="hero-diorama-sky"
          x1="-1"
          x2="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(88.925237 212.370532 -244.320081 77.296552 260 226)"
        >
          <stop offset="0" stopColor="#24422f" />
          <stop offset="1" stopColor="#0d1a12" />
        </linearGradient>
      </defs>

      <style>{`
        .hero-diorama-walker-a {
          animation: hero-diorama-walk-a 26s ease-in-out infinite;
          animation-delay: -5s;
          will-change: transform;
        }
        .hero-diorama-walker-b {
          animation: hero-diorama-walk-b 31s ease-in-out infinite;
          animation-delay: -18s;
          will-change: transform;
        }
        .hero-diorama-bob {
          animation: hero-diorama-step 800ms linear infinite;
        }
        @keyframes hero-diorama-walk-a {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(320px); }
        }
        @keyframes hero-diorama-walk-b {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-320px); }
        }
        @keyframes hero-diorama-step {
          0%, 49.99% { transform: translateY(0); }
          50%, 100% { transform: translateY(-2px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-diorama-walker-a,
          .hero-diorama-walker-b,
          .hero-diorama-bob {
            animation: none;
          }
        }
      `}</style>

      <g transform="translate(1.5 1.5)">
        <g clipPath="url(#hero-diorama-clip)">
          <rect
            width={520}
            height={452}
            rx={4}
            fill="url(#hero-diorama-sky)"
          />

          <Pixels rects={stars} />
          <Pixels rects={moon} />
          <Pixels rects={peaks} />
          <Pixels rects={ground} />
          <Pixels rects={pebbles} />
          <Pixels rects={tent} />
          <Pixels rects={fire} />

          <g className="hero-diorama-walker-a">
            <g className="hero-diorama-bob" style={{ animationDelay: "0ms" }}>
              <Pixels rects={walkerA} />
            </g>
          </g>
          <g className="hero-diorama-walker-b">
            <g
              className="hero-diorama-bob"
              style={{ animationDelay: "-400ms" }}
            >
              <Pixels rects={walkerB} />
            </g>
          </g>

          <text
            x={24}
            y={419}
            fontSize={9}
            fill="#c9f26a"
            style={{ fontFamily: "var(--font-silkscreen), monospace" }}
          >
            CAMPING GAYATRI MOUNTAIN ADVENTURE
          </text>
        </g>

        <rect
          x={1.5}
          y={1.5}
          width={517}
          height={449}
          rx={3}
          fill="none"
          stroke="#3b5a45"
          strokeWidth={3}
        />
      </g>
    </svg>
  );
}
