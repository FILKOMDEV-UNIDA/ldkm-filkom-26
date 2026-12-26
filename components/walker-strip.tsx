type PixelRect = [x: number, y: number, w: number, h: number, fill: string];

type Walker =
  | {
      mode: "legs";
      body: PixelRect[];
      left: PixelRect[];
      right: PixelRect[];
      fromX: number;
      toX: number;
      duration: number;
      delay: number;
      delayLeft: string;
      delayRight: string;
    }
  | {
      mode: "bob";
      body: PixelRect[];
      fromX: number;
      toX: number;
      duration: number;
      delay: number;
      bobDelay: string;
    };

const baseLine: PixelRect = [0, 76, 1280, 2, "#2b4433"];

const groundDashes: PixelRect[] = [
  [8, 78, 16, 2, "#33503c"],
  [66, 78, 16, 2, "#33503c"],
  [124, 78, 16, 2, "#33503c"],
  [182, 78, 16, 2, "#33503c"],
  [240, 78, 16, 2, "#33503c"],
  [298, 78, 16, 2, "#33503c"],
  [356, 78, 16, 2, "#33503c"],
  [414, 78, 16, 2, "#33503c"],
  [472, 78, 16, 2, "#33503c"],
  [530, 78, 16, 2, "#33503c"],
  [588, 78, 16, 2, "#33503c"],
  [646, 78, 16, 2, "#33503c"],
  [704, 78, 16, 2, "#33503c"],
  [762, 78, 16, 2, "#33503c"],
  [820, 78, 16, 2, "#33503c"],
  [878, 78, 16, 2, "#33503c"],
  [936, 78, 16, 2, "#33503c"],
  [994, 78, 16, 2, "#33503c"],
  [1052, 78, 16, 2, "#33503c"],
  [1110, 78, 16, 2, "#33503c"],
  [1168, 78, 16, 2, "#33503c"],
  [1226, 78, 16, 2, "#33503c"]
];

const walkers: Walker[] = [
  {
    mode: "legs",
    body: [
      [52, 34, 12, 3, "#c9f26a"],
      [49, 37, 18, 3, "#c9f26a"],
      [46, 40, 24, 3, "#c9f26a"],
      [46, 43, 3, 3, "#101a14"],
      [49, 43, 18, 3, "#f3c9a2"],
      [67, 43, 3, 3, "#101a14"],
      [46, 46, 3, 3, "#101a14"],
      [49, 46, 3, 3, "#f3c9a2"],
      [52, 46, 3, 3, "#101a14"],
      [55, 46, 6, 3, "#f3c9a2"],
      [61, 46, 3, 3, "#101a14"],
      [64, 46, 3, 3, "#f3c9a2"],
      [67, 46, 3, 3, "#101a14"],
      [46, 49, 3, 3, "#101a14"],
      [49, 49, 6, 3, "#f3c9a2"],
      [55, 49, 6, 3, "#101a14"],
      [61, 49, 6, 3, "#f3c9a2"],
      [67, 49, 3, 3, "#101a14"],
      [43, 52, 3, 9, "#101a14"],
      [46, 52, 24, 9, "#ff8a5b"],
      [70, 52, 3, 9, "#101a14"],
      [46, 61, 3, 3, "#101a14"],
      [49, 61, 18, 3, "#ff8a5b"],
      [67, 61, 3, 3, "#101a14"],
      [46, 64, 3, 3, "#101a14"],
      [49, 64, 18, 3, "#3f5d6e"],
      [67, 64, 3, 3, "#101a14"],
      [46, 67, 3, 3, "#101a14"],
      [49, 67, 6, 3, "#3f5d6e"],
      [55, 67, 6, 3, "#101a14"],
      [61, 67, 6, 3, "#3f5d6e"],
      [67, 67, 3, 3, "#101a14"]
    ],
    left: [
      [46, 70, 3, 6, "#101a14"],
      [49, 70, 6, 6, "#e8e2d2"],
      [55, 70, 3, 6, "#101a14"]
    ],
    right: [
      [61, 70, 3, 6, "#101a14"],
      [64, 70, 6, 6, "#e8e2d2"],
      [70, 70, 3, 6, "#101a14"]
    ],
    fromX: -81,
    toX: 1245,
    duration: 30,
    delay: -1.5,
    delayLeft: "0ms",
    delayRight: "-400ms",
  },
  {
    mode: "bob",
    body: [
      [152, 34, 12, 3, "#c9f26a"],
      [149, 37, 18, 3, "#c9f26a"],
      [146, 40, 24, 3, "#c9f26a"],
      [146, 43, 3, 3, "#101a14"],
      [149, 43, 18, 3, "#f3c9a2"],
      [167, 43, 3, 3, "#101a14"],
      [146, 46, 3, 3, "#101a14"],
      [149, 46, 3, 3, "#f3c9a2"],
      [152, 46, 3, 3, "#101a14"],
      [155, 46, 6, 3, "#f3c9a2"],
      [161, 46, 3, 3, "#101a14"],
      [164, 46, 3, 3, "#f3c9a2"],
      [167, 46, 3, 3, "#101a14"],
      [146, 49, 3, 3, "#101a14"],
      [149, 49, 6, 3, "#f3c9a2"],
      [155, 49, 6, 3, "#101a14"],
      [161, 49, 6, 3, "#f3c9a2"],
      [167, 49, 3, 3, "#101a14"],
      [143, 52, 3, 9, "#101a14"],
      [146, 52, 24, 9, "#ff8a5b"],
      [170, 52, 3, 9, "#101a14"],
      [146, 61, 3, 3, "#101a14"],
      [149, 61, 18, 3, "#ff8a5b"],
      [167, 61, 3, 3, "#101a14"],
      [146, 64, 3, 6, "#101a14"],
      [149, 64, 18, 6, "#3f5d6e"],
      [167, 64, 3, 6, "#101a14"],
      [149, 70, 3, 6, "#101a14"],
      [152, 70, 12, 6, "#e8e2d2"],
      [164, 70, 3, 6, "#101a14"]
    ],
    fromX: 1145,
    toX: -181,
    duration: 34,
    delay: -8.5,
    bobDelay: "-200ms",
  },
  {
    mode: "legs",
    body: [
      [260, 34, 12, 3, "#c9f26a"],
      [257, 37, 18, 3, "#c9f26a"],
      [254, 40, 24, 3, "#c9f26a"],
      [254, 43, 3, 3, "#101a14"],
      [257, 43, 18, 3, "#f3c9a2"],
      [275, 43, 3, 3, "#101a14"],
      [254, 46, 3, 3, "#101a14"],
      [257, 46, 3, 3, "#f3c9a2"],
      [260, 46, 3, 3, "#101a14"],
      [263, 46, 6, 3, "#f3c9a2"],
      [269, 46, 3, 3, "#101a14"],
      [272, 46, 3, 3, "#f3c9a2"],
      [275, 46, 3, 3, "#101a14"],
      [254, 49, 3, 3, "#101a14"],
      [257, 49, 6, 3, "#f3c9a2"],
      [263, 49, 6, 3, "#101a14"],
      [269, 49, 6, 3, "#f3c9a2"],
      [275, 49, 3, 3, "#101a14"],
      [251, 52, 3, 9, "#101a14"],
      [254, 52, 24, 9, "#ff8a5b"],
      [278, 52, 3, 9, "#101a14"],
      [254, 61, 3, 3, "#101a14"],
      [257, 61, 18, 3, "#ff8a5b"],
      [275, 61, 3, 3, "#101a14"],
      [254, 64, 3, 3, "#101a14"],
      [257, 64, 18, 3, "#3f5d6e"],
      [275, 64, 3, 3, "#101a14"],
      [254, 67, 3, 3, "#101a14"],
      [257, 67, 6, 3, "#3f5d6e"],
      [263, 67, 6, 3, "#101a14"],
      [269, 67, 6, 3, "#3f5d6e"],
      [275, 67, 3, 3, "#101a14"]
    ],
    left: [
      [254, 70, 3, 6, "#101a14"],
      [257, 70, 6, 6, "#e8e2d2"],
      [263, 70, 3, 6, "#101a14"]
    ],
    right: [
      [269, 70, 3, 6, "#101a14"],
      [272, 70, 6, 6, "#e8e2d2"],
      [278, 70, 3, 6, "#101a14"]
    ],
    fromX: -289,
    toX: 1037,
    duration: 32,
    delay: -14.4,
    delayLeft: "-150ms",
    delayRight: "-550ms",
  },
  {
    mode: "bob",
    body: [
      [608, 52, 8, 2, "#c9f26a"],
      [606, 54, 12, 2, "#c9f26a"],
      [604, 56, 16, 2, "#c9f26a"],
      [604, 58, 2, 2, "#101a14"],
      [606, 58, 12, 2, "#f3c9a2"],
      [618, 58, 2, 2, "#101a14"],
      [604, 60, 2, 2, "#101a14"],
      [606, 60, 2, 2, "#f3c9a2"],
      [608, 60, 2, 2, "#101a14"],
      [610, 60, 4, 2, "#f3c9a2"],
      [614, 60, 2, 2, "#101a14"],
      [616, 60, 2, 2, "#f3c9a2"],
      [618, 60, 2, 2, "#101a14"],
      [604, 62, 2, 2, "#101a14"],
      [606, 62, 4, 2, "#f3c9a2"],
      [610, 62, 4, 2, "#101a14"],
      [614, 62, 4, 2, "#f3c9a2"],
      [618, 62, 2, 2, "#101a14"],
      [602, 64, 2, 6, "#101a14"],
      [604, 64, 16, 6, "#ff8a5b"],
      [620, 64, 2, 6, "#101a14"],
      [604, 70, 2, 2, "#101a14"],
      [606, 70, 12, 2, "#ff8a5b"],
      [618, 70, 2, 2, "#101a14"],
      [604, 72, 2, 4, "#101a14"],
      [606, 72, 12, 4, "#3f5d6e"],
      [618, 72, 2, 4, "#101a14"],
      [606, 76, 2, 4, "#101a14"],
      [608, 76, 8, 4, "#e8e2d2"],
      [616, 76, 2, 4, "#101a14"]
    ],
    fromX: 686,
    toX: -630,
    duration: 27,
    delay: -17.55,
    bobDelay: "-300ms",
  },
  {
    mode: "bob",
    body: [
      [708, 52, 8, 2, "#c9f26a"],
      [706, 54, 12, 2, "#c9f26a"],
      [704, 56, 16, 2, "#c9f26a"],
      [704, 58, 2, 2, "#101a14"],
      [706, 58, 12, 2, "#f3c9a2"],
      [718, 58, 2, 2, "#101a14"],
      [704, 60, 2, 2, "#101a14"],
      [706, 60, 2, 2, "#f3c9a2"],
      [708, 60, 2, 2, "#101a14"],
      [710, 60, 4, 2, "#f3c9a2"],
      [714, 60, 2, 2, "#101a14"],
      [716, 60, 2, 2, "#f3c9a2"],
      [718, 60, 2, 2, "#101a14"],
      [704, 62, 2, 2, "#101a14"],
      [706, 62, 4, 2, "#f3c9a2"],
      [710, 62, 4, 2, "#101a14"],
      [714, 62, 4, 2, "#f3c9a2"],
      [718, 62, 2, 2, "#101a14"],
      [702, 64, 2, 6, "#101a14"],
      [704, 64, 16, 6, "#ff8a5b"],
      [720, 64, 2, 6, "#101a14"],
      [704, 70, 2, 2, "#101a14"],
      [706, 70, 12, 2, "#ff8a5b"],
      [718, 70, 2, 2, "#101a14"],
      [704, 72, 2, 2, "#101a14"],
      [706, 72, 12, 2, "#3f5d6e"],
      [718, 72, 2, 2, "#101a14"],
      [704, 74, 2, 2, "#101a14"],
      [706, 74, 4, 2, "#3f5d6e"],
      [710, 74, 4, 2, "#101a14"],
      [714, 74, 4, 2, "#3f5d6e"],
      [718, 74, 2, 2, "#101a14"],
      [704, 76, 2, 4, "#101a14"],
      [706, 76, 4, 4, "#e8e2d2"],
      [710, 76, 2, 4, "#101a14"],
      [714, 76, 2, 4, "#101a14"],
      [716, 76, 4, 4, "#e8e2d2"],
      [720, 76, 2, 4, "#101a14"]
    ],
    fromX: -730,
    toX: 586,
    duration: 29,
    delay: -24.65,
    bobDelay: "-650ms",
  },
];

const driftCss = walkers
  .map(
    (walker, i) => `
      .walker-strip-mover-${i} {
        animation: walker-strip-drift-${i} ${walker.duration}s linear infinite;
        animation-delay: ${walker.delay}s;
      }
      @keyframes walker-strip-drift-${i} {
        from { transform: translateX(${walker.fromX}px); }
        to { transform: translateX(${walker.toX}px); }
      }
    `,
  )
  .join("");

function Pixel({ rect }: { rect: PixelRect }) {
  const [x, y, w, h, fill] = rect;
  return <rect transform={`translate(${x} ${y})`} width={w} height={h} fill={fill} />;
}

function WalkerStripSvg({
  width,
  idSuffix,
}: {
  width: number;
  idSuffix: string;
}) {
  const clipId = `walker-strip-clip-${idSuffix}`;
  return (
    <svg
      width={width}
      height={88}
      viewBox={`0 0 ${width} 88`}
      aria-hidden="true"
      className="h-auto w-full"
    >
      <defs>
        <clipPath id={clipId}>
          <rect width={width} height={88} />
        </clipPath>
      </defs>
      <style>{`
        .walker-strip-leg { animation: walker-strip-step 800ms linear infinite; }
        .walker-strip-bob { animation: walker-strip-bob 800ms linear infinite; }
        @keyframes walker-strip-step {
          0%, 49.99% { transform: translateY(-3px); }
          50%, 100% { transform: translateY(0); }
        }
        @keyframes walker-strip-bob {
          0%, 49.99% { transform: translateY(0); }
          50%, 100% { transform: translateY(-2px); }
        }
        ${driftCss}
        @media (prefers-reduced-motion: reduce) {
          .walker-strip-leg,
          .walker-strip-bob,
          [class^="walker-strip-mover-"] { animation: none; }
        }
      `}</style>
      <g clipPath={`url(#${clipId})`}>
        <Pixel rect={baseLine} />
        <g className="walker-strip-ground">
          {groundDashes.map((rect, i) => (
            <Pixel key={i} rect={rect} />
          ))}
        </g>
        {walkers.map((walker, i) => (
          <g key={i} className={`walker-strip-mover-${i}`}>
            <g
              className={walker.mode === "bob" ? "walker-strip-bob" : undefined}
              style={walker.mode === "bob" ? { animationDelay: walker.bobDelay } : undefined}
            >
              {walker.body.map((rect, j) => (
                <Pixel key={j} rect={rect} />
              ))}
              {walker.mode === "legs" ? (
                <>
                  <g
                    className="walker-strip-leg"
                    style={{ animationDelay: walker.delayLeft }}
                  >
                    {walker.left.map((rect, j) => (
                      <Pixel key={j} rect={rect} />
                    ))}
                  </g>
                  <g
                    className="walker-strip-leg"
                    style={{ animationDelay: walker.delayRight }}
                  >
                    {walker.right.map((rect, j) => (
                      <Pixel key={j} rect={rect} />
                    ))}
                  </g>
                </>
              ) : null}
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function WalkerStrip() {
  return (
    <>
      <div className="sm:hidden">
        <WalkerStripSvg width={560} idSuffix="mobile" />
      </div>
      <div className="hidden sm:block">
        <WalkerStripSvg width={1280} idSuffix="desktop" />
      </div>
    </>
  );
}
