/**
 * Stacked area chart: Layer 1 (bottom) = Scanning Receipts, Layer 2 = Active but NOT Scanning.
 * Smooth curves via Catmull–Rom → cubic Bézier (basis-like fluidity).
 */

const DATA = [
  { day: 1, scanning: 33.2, browsing: 19.0 },
  { day: 2, scanning: 23.9, browsing: 16.6 },
  { day: 3, scanning: 17.4, browsing: 7.6 },
  { day: 4, scanning: 12.4, browsing: 4.2 },
  { day: 5, scanning: 7.9, browsing: 3.1 },
  { day: 6, scanning: 4.3, browsing: 2.2 },
  { day: 7, scanning: 1.5, browsing: 6.2 }
];

const CHARCOAL = "#1d1d1f";
const SLATE_TINT = "rgba(29, 29, 31, 0.22)";

function catmullRomToBezierPath(points) {
  if (points.length < 2) return "";
  const n = points.length;
  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < n - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < n ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function buildStackedAreas({ width, height, padL, padR, padT, padB }) {
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const baseline = padT + innerH;

  const totals = DATA.map((r) => r.scanning + r.browsing);
  const maxTotal = Math.max(...totals);

  const xAt = (dayIndex) => padL + (dayIndex / (DATA.length - 1)) * innerW;

  const ptsScanning = DATA.map((row, i) => ({
    x: xAt(i),
    y: baseline - (row.scanning / maxTotal) * innerH
  }));

  const ptsTotal = DATA.map((row, i) => ({
    x: xAt(i),
    y: baseline - ((row.scanning + row.browsing) / maxTotal) * innerH
  }));

  const pathScanningTop = catmullRomToBezierPath(ptsScanning);

  const x0 = ptsScanning[0].x;
  const xN = ptsScanning[ptsScanning.length - 1].x;
  const yNTot = ptsTotal[ptsTotal.length - 1].y;
  const y0Scan = ptsScanning[0].y;

  const areaScanning = `${pathScanningTop} L ${xN} ${baseline} L ${x0} ${baseline} Z`;

  const revTotal = catmullRomToBezierPath([...ptsTotal].reverse());
  const revCurve = revTotal.replace(/^M\s+[\d.]+\s+[\d.]+\s*/, "");
  const areaBrowsingBand = `${pathScanningTop} L ${xN} ${yNTot} ${revCurve} L ${x0} ${y0Scan} Z`;

  return {
    areaScanning,
    areaBrowsing: areaBrowsingBand,
    baseline,
    padL,
    padR,
    padT,
    innerW,
    innerH,
    xAt
  };
}

function EngagementGapStackedChart() {
  const w = 920;
  const h = 380;
  const padL = 52;
  const padR = 28;
  const padT = 28;
  const padB = 56;

  const { areaScanning, areaBrowsing, baseline, padL: pl, innerW } = buildStackedAreas({
    width: w,
    height: h,
    padL,
    padR,
    padT,
    padB
  });

  const ticks = [1, 2, 3, 4, 5, 6, 7];
  const tickY = baseline + 18;

  return (
    <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-4 md:p-6">
      <div className="mb-4 md:mb-5">
        <h3 className="font-fraunces-soft text-[22px] font-semibold tracking-[-0.02em] text-[#111111] md:text-[26px]">
          Bridging the Conversion Gap
        </h3>
        <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#424245] md:text-[16px]">
          A cohort analysis revealed an engagement plateau in the core scanning loop. We were seeing
          high app-open frequency but a stagnation in task completion, suggesting that the effort to
          earn ratio wasn&apos;t resonating with our core users.
        </p>
      </div>

      <div className="relative w-full [&_svg]:h-auto [&_svg]:max-h-[min(52vh,420px)] [&_svg]:w-full">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="xMidYMid meet"
          className="block"
          role="img"
          aria-labelledby="chart-title chart-desc"
        >
          <title id="chart-title">Bridging the Conversion Gap — stacked area by day</title>
          <desc id="chart-desc">
            Cohort view: scanning receipts versus active but not scanning across days one through
            seven of the week.
          </desc>

          <defs>
            <pattern id="gridLight" width="12" height="12" patternUnits="userSpaceOnUse">
              <path d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect x="0" y="0" width={w} height={h} fill="#fafafa" />
          <rect x={pl} y={padT} width={innerW} height={h - padT - padB} fill="url(#gridLight)" />

          <path d={areaScanning} fill={CHARCOAL} fillOpacity="1" />
          <path d={areaBrowsing} fill={SLATE_TINT} />

          <line
            x1={pl}
            x2={w - padR}
            y1={baseline}
            y2={baseline}
            stroke="rgba(0,0,0,0.25)"
            strokeWidth="1"
          />

          {ticks.map((day) => {
            const xi = pl + ((day - 1) / 6) * innerW;
            return (
              <g key={day}>
                <line
                  x1={xi}
                  x2={xi}
                  y1={baseline}
                  y2={baseline + 5}
                  stroke="rgba(0,0,0,0.35)"
                  strokeWidth="1"
                />
                <text
                  x={xi}
                  y={tickY}
                  textAnchor="middle"
                  className="fill-[#6e6e73] font-inter text-[11px]"
                  style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 11 }}
                >
                  {day}
                </text>
              </g>
            );
          })}

          <text
            x={w / 2}
            y={h - 12}
            textAnchor="middle"
            style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 11 }}
            fill="#8e8e93"
          >
            Days per week
          </text>
        </svg>
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-black/10 pt-4 text-[13px] text-[#424245]">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-[#1d1d1f]" aria-hidden />
          <span className="font-inter font-medium">Scanning receipts</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-sm border border-black/15"
            style={{ backgroundColor: "rgba(29,29,31,0.22)" }}
            aria-hidden
          />
          <span className="font-inter font-medium">Active but not scanning</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default EngagementGapStackedChart;
