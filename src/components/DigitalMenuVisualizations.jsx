/**
 * Coded visualizations for the Digital Menu case study (survey bar chart + sprint timeline).
 */

const CUISINE_DATA = [
  { label: "Indian", value: 15 },
  { label: "Japanese", value: 14 },
  { label: "Thai", value: 14 },
  { label: "Pizza", value: 13 },
  { label: "Burgers", value: 11 },
  { label: "Sushi", value: 11 },
  { label: "Mexican", value: 10 },
  { label: "Chinese", value: 9 },
  { label: "Korean", value: 9 },
  { label: "Ramen", value: 8 },
  { label: "Burritos", value: 6 },
  { label: "Dumplings", value: 6 },
  { label: "Italian", value: 5 },
  { label: "Pasta", value: 5 },
  { label: "Steak", value: 5 },
  { label: "Fried Chicken", value: 4 },
  { label: "Healthy Food", value: 4 },
  { label: "Mediterranean", value: 4 },
  { label: "Sandwiches", value: 4 },
  { label: "Soups", value: 4 },
  { label: "Vietnamese", value: 4 },
  { label: "Low Carb", value: 3 },
  { label: "Salads", value: 3 },
  { label: "Spicy Food", value: 3 },
  { label: "Tacos", value: 3 }
];

const BAR_GREEN = "#11523D";
const MAX_USERS = 15;

export function DigitalMenuCuisineChart() {
  const w = 920;
  const h = 420;
  const padL = 52;
  const padR = 28;
  const padT = 44;
  const padB = 132;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const n = CUISINE_DATA.length;
  const slot = innerW / n;
  const barW = slot * 0.62;
  const baseline = padT + innerH;
  const yTicks = [0, 5, 10, 15];

  return (
    <figure className="mt-7 overflow-hidden rounded-2xl border border-black/10 bg-white p-4 md:p-6">
      <figcaption className="font-inter mb-4 text-[14px] font-medium text-[#424245] md:text-[15px]">
        Cuisine preferences from Google Sunnyvale surveys (respondent counts).
      </figcaption>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="min-w-[640px] w-full max-w-full"
          role="img"
          aria-labelledby="cuisine-chart-title"
        >
          <title id="cuisine-chart-title">
            Bar chart of cuisine preferences by number of users, zero to fifteen
          </title>

          <line
            x1={padL}
            x2={padL}
            y1={padT}
            y2={baseline}
            stroke="#d2d2d7"
            strokeWidth="1"
          />
          <line
            x1={padL}
            x2={w - padR}
            y1={baseline}
            y2={baseline}
            stroke="#d2d2d7"
            strokeWidth="1"
          />

          {yTicks.map((tick) => {
            const y = baseline - (tick / MAX_USERS) * innerH;
            return (
              <g key={tick}>
                {tick > 0 && (
                  <line
                    x1={padL}
                    x2={w - padR}
                    y1={y}
                    y2={y}
                    stroke="#ececef"
                    strokeWidth="1"
                  />
                )}
                <text
                  x={padL - 10}
                  y={y + 4}
                  textAnchor="end"
                  style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 11 }}
                  fill="#6e6e73"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          <text
            x={18}
            y={padT + innerH / 2}
            transform={`rotate(-90 18 ${padT + innerH / 2})`}
            style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 12 }}
            fill="#424245"
            textAnchor="middle"
          >
            Users
          </text>

          {CUISINE_DATA.map((row, i) => {
            const cx = padL + slot * i + slot / 2;
            const bh = (row.value / MAX_USERS) * innerH;
            const x = cx - barW / 2;
            const y = baseline - bh;
            return (
              <g key={row.label}>
                <rect x={x} y={y} width={barW} height={bh} rx={2} fill={BAR_GREEN} />
                <text
                  x={cx}
                  y={baseline + 14}
                  textAnchor="end"
                  transform={`rotate(-62 ${cx} ${baseline + 14})`}
                  style={{ fontFamily: "Inter, system-ui, sans-serif", fontSize: 10 }}
                  fill="#424245"
                >
                  {row.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}
