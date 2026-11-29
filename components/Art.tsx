/**
 * Diamond's own moving artwork. Icons are drawn on a 48-unit grid: line work in
 * the current text colour, one solid orange shape each. Scenes are larger
 * drawings for contact and closing sections. All of it is decoration, so it is
 * hidden from screen readers.
 */

const fill = "fill-primary stroke-none";

const icons = {
  truck: (
    <>
      <path className={fill} d="M4 12h24v21H4z" />
      <path d="M4 12h24v21H4zM28 19h9l7 8v6H28M34 19v8h10" />
      <circle cx="13" cy="35" r="4.5" fill="var(--art-ground, #fff)" />
      <circle cx="35" cy="35" r="4.5" fill="var(--art-ground, #fff)" />
    </>
  ),
  box: (
    <>
      <path className={fill} d="M20 15h8v11l-4-3-4 3z" />
      <path d="M7 15h34v27H7zM7 15l5-8h24l5 8M24 7v8M20 15v11l4-3 4 3V15M12 36h8" />
    </>
  ),
  boxes: (
    <>
      <path className={fill} d="M15 7h18v16H15z" />
      <path d="M15 7h18v16H15zM6 23h18v18H6zM24 23h18v18H24zM21 7v6h6V7M12 23v6h6v-6M30 23v6h6v-6" />
    </>
  ),
  sofa: (
    <>
      <path className={fill} d="M12 13h24v14H12z" />
      <path d="M12 24v-9a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v9M6 23a3 3 0 0 1 6 0v5h24v-5a3 3 0 0 1 6 0v13H6zM10 36v5M38 36v5" />
    </>
  ),
  villa: (
    <>
      <path className={fill} d="M20 29h8v13h-8z" />
      <path d="M4 22 24 7l20 15M9 19v23h30V19M20 42V29h8v13M13 25h4v4h-4zM31 25h4v4h-4z" />
    </>
  ),
  tower: (
    <>
      <path className={fill} d="M27 18h13v24H27z" />
      <path d="M8 42V6h19v36M27 18h13v24M4 42h40M13 13h3M20 13h3M13 21h3M20 21h3M13 29h3M20 29h3M32 25h3M32 33h3" />
    </>
  ),
  office: (
    <>
      <path className={fill} d="M14 9h20v14H14z" />
      <path d="M14 9h20v14H14zM24 23v7M5 30h38M9 30v12M39 30v12M28 30v8h11" />
    </>
  ),
  tools: (
    <>
      <path className={fill} d="m10 32 17-17 6 6-17 17z" />
      <path d="m27 15 3-3a9 9 0 0 1 11-2l-6 6 1 4 4 1 3-4a9 9 0 0 1-11 10l-16 16a4.2 4.2 0 0 1-6-6z" />
    </>
  ),
  storage: (
    <>
      <path className={fill} d="M14 24h20v18H14z" />
      <path d="M5 42V17L24 7l19 10v25M14 42V24h20v18M14 30h20M14 36h20M20 17h8" />
    </>
  ),
  cargo: (
    <>
      <path className={fill} d="M5 14h38v22H5z" />
      <path d="M5 14h38v22H5zM12 19v12M18 19v12M24 19v12M30 19v12M36 19v12M9 36v5M39 36v5" />
    </>
  ),
  trolley: (
    <>
      <path className={fill} d="M17 20h17v15H17z" />
      <path d="M6 6h6v34h30M17 20h17v15H17zM20 9h11v11H20z" />
      <circle cx="13" cy="41" r="3.5" fill="var(--art-ground, #fff)" />
    </>
  ),
  clipboard: (
    <>
      <path className={fill} d="M17 5h14v8H17z" />
      <path d="M17 9h-7v33h28V9h-7M17 5h14v8H17zM16 22l3 3 5-5M28 23h5M16 33l3 3 5-5M28 34h5" />
    </>
  ),
  price: (
    <>
      <path
        className={fill}
        d="M6 8h18l18 18-18 18L6 26z"
        transform="translate(0 -2)"
      />
      <path d="M6 6h18l18 18-18 18L6 24z" />
      <circle cx="15" cy="15" r="3" fill="var(--art-ground, #fff)" />
    </>
  ),
  shield: (
    <>
      <path
        className={fill}
        d="M24 5 40 11v12c0 10-7 16-16 20-9-4-16-10-16-20V11z"
      />
      <path d="M24 5 40 11v12c0 10-7 16-16 20-9-4-16-10-16-20V11zM16 23l6 6 11-12" />
    </>
  ),
  pin: (
    <>
      <path
        className={fill}
        d="M24 5a14 14 0 0 1 14 14c0 10-14 24-14 24S10 29 10 19A14 14 0 0 1 24 5z"
      />
      <path d="M24 5a14 14 0 0 1 14 14c0 10-14 24-14 24S10 29 10 19A14 14 0 0 1 24 5z" />
      <circle cx="24" cy="19" r="5" fill="var(--art-ground, #fff)" />
    </>
  ),
  route: (
    <>
      <circle className={fill} cx="11" cy="37" r="6" />
      <circle className={fill} cx="37" cy="11" r="6" />
      <circle cx="11" cy="37" r="6" />
      <circle cx="37" cy="11" r="6" />
      <path
        d="M17 37h13a7 7 0 0 0 0-14H18a7 7 0 0 1 0-14h13"
        strokeDasharray="5 4"
      />
    </>
  ),
  lift: (
    <>
      <path className={fill} d="M12 14h12v28H12z" />
      <path d="M7 42V6h34v36M12 42V14h24v28M24 14v28M18 10l3-3 3 3M28 7l3 3 3-3M4 42h40" />
    </>
  ),
  stairs: (
    <>
      <path className={fill} d="M24 5h14v12H24z" />
      <path d="M24 5h14v12H24zM5 42h9v-8h9v-8h9v-8h11v24z" />
    </>
  ),
  clock: (
    <>
      <circle className={fill} cx="24" cy="24" r="18" />
      <circle cx="24" cy="24" r="18" />
      <path d="M24 13v11l8 5" />
    </>
  ),
  calendar: (
    <>
      <path className={fill} d="M7 11h34v10H7z" />
      <path d="M7 11h34v31H7zM7 21h34M15 6v10M33 6v10M15 29h5M28 29h5M15 35h5" />
    </>
  ),
  fragile: (
    <>
      <path className={fill} d="M13 6h22l-2 12a9 9 0 0 1-18 0z" />
      <path d="M13 6h22l-2 12a9 9 0 0 1-18 0zM24 27v15M15 42h18M25 6l-4 7 6 4-3 5" />
    </>
  ),
  crew: (
    <>
      <circle className={fill} cx="24" cy="14" r="7" />
      <circle cx="24" cy="14" r="7" />
      <path d="M10 42v-7a14 11 0 0 1 28 0v7M19 28l5 6 5-6M8 22a4 4 0 1 1 3-7M40 22a4 4 0 1 0-3-7" />
    </>
  ),
  support: (
    <>
      <path className={fill} d="M8 25h8v13H8zM32 25h8v13h-8z" />
      <path d="M8 31v-7a16 16 0 0 1 32 0v7M8 25h8v13H8zM32 25h8v13h-8zM36 38c0 4-5 5-10 5" />
    </>
  ),
  diamond: (
    <>
      <path className={fill} d="M24 6 42 24 24 42 6 24z" />
      <path d="M24 6 42 24 24 42 6 24z" />
    </>
  ),
} as const;

export type ArtName = keyof typeof icons;

export function ArtIcon({
  name,
  className = "size-12",
}: {
  name: ArtName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`art shrink-0 ${className}`}
    >
      {icons[name]}
    </svg>
  );
}

/** First match wins, so the specific subjects come before the general ones. */
const subjects: [RegExp, ArtName][] = [
  [/insur|licen|safe|protect|secur|trust|guarantee/i, "shield"],
  [/pric|afford|cost|quote|package|transparen/i, "price"],
  [/same.?day|short.?notice|on.?time|hour|24\/7|urgent|last.?minute/i, "clock"],
  [/fragile|glass|\bart(work)?\b|valuable|piano|antique/i, "fragile"],
  [/stor|warehous/i, "storage"],
  [/cargo|\bship|freight|logistic|international/i, "cargo"],
  [/dismantl|assembl|install/i, "tools"],
  [/furniture|sofa|bedroom|room|appliance|item/i, "sofa"],
  [/pack|material|carton|box/i, "boxes"],
  [/lift|elevator|high.?rise/i, "lift"],
  [/stair/i, "stairs"],
  [/villa|townhouse|home|house|famil|residential/i, "villa"],
  [/apartment|flat|studio|tower|building/i, "tower"],
  [/office|business|commercial|shop|corporate/i, "office"],
  [/emirate|intercity|route|distance|between|road/i, "route"],
  [/area|local|dubai|sharjah|serving|location|parking/i, "pin"],
  [/team|crew|professional|specialist|staff/i, "crew"],
  [/support|contact|communication|dedicated/i, "support"],
  [/survey|plan|check|process|experience|year|since/i, "clipboard"],
  [/mov|transport|truck|deliver|relocat|fleet|load/i, "truck"],
];

export function artFor(text: string, fallback: ArtName = "box"): ArtName {
  return subjects.find(([pattern]) => pattern.test(text))?.[1] ?? fallback;
}

/** The icon that suits a heading or short point. */
export function SubjectIcon({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return <ArtIcon name={artFor(text)} className={className} />;
}

const wheel = (x: number) => (
  <>
    <circle cx={x} cy="112" r="15" className="fill-black" />
    <circle cx={x} cy="112" r="6" className="fill-line" />
  </>
);

/** A loaded Diamond truck on the road. Drawn for dark and light grounds. */
export function TruckScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 140"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g className="fill-primary">
        <rect x="6" y="66" width="26" height="5" rx="2.5" />
        <rect x="0" y="84" width="38" height="5" rx="2.5" />
        <rect x="14" y="102" width="20" height="5" rx="2.5" />
      </g>
      {/* cargo body */}
      <rect
        x="48"
        y="24"
        width="168"
        height="82"
        rx="6"
        className="fill-white"
      />
      <rect x="48" y="90" width="168" height="16" className="fill-primary" />
      <path d="m88 40 17 17-17 17-17-17z" className="fill-primary" />
      <g className="fill-ink">
        <rect x="114" y="46" width="76" height="9" rx="2" />
        <rect x="114" y="62" width="52" height="7" rx="2" />
      </g>
      {/* cab */}
      <path d="M220 48h42l32 30v28h-74z" className="fill-primary" />
      <path d="M230 56h28l22 22h-50z" className="fill-ink" />
      <rect
        x="284"
        y="90"
        width="10"
        height="8"
        rx="2"
        className="fill-white"
      />
      {wheel(88)}
      {wheel(182)}
      {wheel(262)}
      <rect x="0" y="130" width="320" height="3" className="fill-muted" />
    </svg>
  );
}

/** Stacked, taped cartons with a handling arrow. */
export function CartonScene({ className = "" }: { className?: string }) {
  const carton = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" className="fill-primary" />
      <rect
        x={x + w / 2 - 7}
        y={y}
        width="14"
        height={h * 0.42}
        className="fill-white"
      />
      <rect
        x={x + 8}
        y={y + h - 14}
        width={w * 0.34}
        height="5"
        rx="2"
        className="fill-ink"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="3"
        fill="none"
        className="stroke-ink"
        strokeWidth="3"
      />
    </g>
  );
  return (
    <svg
      viewBox="0 0 200 150"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {carton(10, 78, 92, 62)}
      {carton(104, 90, 84, 50)}
      {carton(46, 22, 78, 54)}
      <path
        d="M156 66V30m0 0-11 12m11-12 11 12"
        fill="none"
        className="stroke-primary"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="0" y="142" width="200" height="3" className="fill-muted" />
    </svg>
  );
}

/** The footer's road with the truck parked on it. */
export function RoadScene() {
  return (
    <div aria-hidden="true" className="road-scene">
      <div className="wrap">
        <TruckScene className="road-truck" />
      </div>
      <div className="road" />
    </div>
  );
}
