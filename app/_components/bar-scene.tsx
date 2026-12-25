type Bottle = { x: number; w: number; h: number; fill: string; label?: string };

const TOP_SHELF: Bottle[] = [
	{ x: 760, w: 42, h: 128, fill: '#3b1c20' },
	{ x: 818, w: 50, h: 108, fill: '#4a2320', label: '#a9795a' },
	{ x: 880, w: 38, h: 142, fill: '#2c3a2f' },
	{ x: 940, w: 52, h: 118, fill: '#6b3420', label: '#d8a873' },
	{ x: 1004, w: 40, h: 146, fill: '#34503d', label: '#cdb98a' },
	{ x: 1066, w: 54, h: 112, fill: '#8a4a1d', label: '#f0d3a0' },
	{ x: 1130, w: 40, h: 140, fill: '#5b2028' },
	{ x: 1192, w: 52, h: 122, fill: '#a55e1f', label: '#f6e0b5' },
	{ x: 1254, w: 40, h: 148, fill: '#3d6048', label: '#e2cf9c' },
	{ x: 1316, w: 54, h: 114, fill: '#8a4a1d' },
	{ x: 1380, w: 42, h: 138, fill: '#5b2028', label: '#dcae7c' },
];

const LOW_SHELF: Bottle[] = [
	{ x: 748, w: 52, h: 116, fill: '#3a1d1c' },
	{ x: 812, w: 40, h: 144, fill: '#2b3b30', label: '#93805e' },
	{ x: 872, w: 54, h: 112, fill: '#5e2d1c' },
	{ x: 1236, w: 42, h: 146, fill: '#74301f', label: '#e6bd88' },
	{ x: 1298, w: 56, h: 118, fill: '#34503d', label: '#d9c594' },
	{ x: 1366, w: 42, h: 140, fill: '#8f4f1c' },
];

// Fills the left of the shelves on small screens, where no text sits on top.
const TOP_SHELF_LEFT = TOP_SHELF.map((b) => ({ ...b, x: b.x - 690 }));
const LOW_SHELF_LEFT = TOP_SHELF.map((b) => ({ ...b, x: 1450 - b.x }));

function BottleShape({ x, w, h, fill, label, base }: Bottle & { base: number }) {
	const left = x - w / 2;
	const right = x + w / 2;
	const neck = w * 0.17;
	const top = base - h;
	const shoulder = top + h * 0.32;
	const body = shoulder + h * 0.12;

	return (
		<g>
			<path
				d={`M${left} ${base}V${body}Q${left} ${shoulder} ${x - neck} ${shoulder - 6}V${top}H${x + neck}V${shoulder - 6}Q${right} ${shoulder} ${right} ${body}V${base}Z`}
				fill={fill}
			/>
			<rect x={x - neck - 2} y={top - 6} width={neck * 2 + 4} height='14' rx='2' fill='#1b0e12' />
			{label && <rect x={left} y={base - h * 0.44} width={w} height={h * 0.26} fill={label} />}
			<rect x={right - 9} y={body + 4} width='4' height={base - body - 12} rx='2' fill='#ffe2ad' opacity='.4' />
		</g>
	);
}

/** Decorative back bar at night. On large screens the left side is plain so text can sit on it. */
export function BarScene({ className }: { className?: string }) {
	return (
		<svg
			viewBox='0 0 1440 720'
			preserveAspectRatio='xMaxYMax slice'
			aria-hidden='true'
			className={className}
		>
			<defs>
				<radialGradient id='lamp-glow'>
					<stop offset='0' stopColor='#ffb84d' stopOpacity='.6' />
					<stop offset='.45' stopColor='#d9742b' stopOpacity='.22' />
					<stop offset='1' stopColor='#d9742b' stopOpacity='0' />
				</radialGradient>
				<linearGradient id='dim-left' x1='0' x2='1'>
					<stop offset='0' stopColor='#241217' stopOpacity='.75' />
					<stop offset='1' stopColor='#241217' stopOpacity='0' />
				</linearGradient>
				<linearGradient id='fade-top' x1='0' x2='0' y1='0' y2='1'>
					<stop offset='0' stopColor='#241217' />
					<stop offset='1' stopColor='#241217' stopOpacity='0' />
				</linearGradient>
				<linearGradient id='clear-left' x1='0' x2='1'>
					<stop offset='.72' stopColor='#241217' />
					<stop offset='1' stopColor='#241217' stopOpacity='0' />
				</linearGradient>
				<linearGradient id='whiskey' x1='0' x2='0' y1='0' y2='1'>
					<stop offset='0' stopColor='#f7b548' />
					<stop offset='1' stopColor='#b8561a' />
				</linearGradient>
				<linearGradient id='counter' x1='0' x2='0' y1='0' y2='1'>
					<stop offset='0' stopColor='#6d3420' />
					<stop offset='1' stopColor='#3a1a16' />
				</linearGradient>
			</defs>

			<rect width='1440' height='720' fill='#241217' />
			<circle cx='1120' cy='190' r='520' fill='url(#lamp-glow)' />

			{[...TOP_SHELF_LEFT, ...TOP_SHELF].map((b) => (
				<BottleShape key={b.x} {...b} base={300} />
			))}
			{[...LOW_SHELF_LEFT, ...LOW_SHELF].map((b) => (
				<BottleShape key={b.x} {...b} base={500} />
			))}
			{[300, 500].map((y) => (
				<g key={y}>
					<rect y={y} width='1440' height='12' fill='#7a3d22' />
					<rect y={y + 12} width='1440' height='10' fill='#1b0e12' opacity='.6' />
				</g>
			))}
			<rect width='900' height='604' fill='url(#dim-left)' />
			<rect width='940' height='604' fill='url(#clear-left)' className='hidden lg:block' />

			<g transform='translate(0 84)'>
				<path d='M1120-84V52' stroke='#0f0709' strokeWidth='5' />
				<rect y='-84' width='1440' height='130' fill='url(#fade-top)' className='lg:hidden' />
				<path d='M1046 116Q1050 52 1120 50Q1190 52 1194 116Z' fill='#12080a' />
				<path d='M1150 56Q1186 70 1194 116H1176Q1174 78 1150 56Z' fill='#7a3d22' />
				<ellipse cx='1120' cy='116' rx='74' ry='9' fill='#ffd488' />
			</g>
			<path d='M1050 204H1190L1310 604H930Z' fill='#ffc76b' opacity='.1' />

			<rect y='604' width='1440' height='116' fill='url(#counter)' />
			<rect y='604' width='1440' height='7' fill='#c4742f' />
			<ellipse cx='1090' cy='664' rx='250' ry='30' fill='#f0a33c' opacity='.3' />
			<ellipse cx='1052' cy='677' rx='140' ry='11' fill='#1b0e12' opacity='.6' />

			<path d='M944 372H1196L1174 660Q1173 676 1157 676H983Q967 676 966 660Z' fill='#fff' opacity='.14' />
			<path d='M953 456H1187L1173 640Q1172 652 1160 652H980Q968 652 967 640Z' fill='url(#whiskey)' />
			<path d='M953 456H1030L1018 652H980Q968 652 967 640Z' fill='#5e210f' opacity='.4' />
			<g transform='rotate(-10 1078 500)'>
				<rect x='1006' y='424' width='142' height='142' rx='16' fill='#fff3d9' opacity='.42' />
				<path d='M1022 424H1132Q1148 424 1148 440V462H1006V440Q1006 424 1022 424Z' fill='#fff' opacity='.5' />
			</g>
			<g transform='translate(966 366)'>
				<circle r='60' fill='#e5741c' />
				<circle r='52' fill='#ffe3b3' />
				<circle r='46' fill='#f7992f' />
				{[0, 45, 90, 135].map((angle) => (
					<path key={angle} d='M-46 0H46' transform={`rotate(${angle + 12})`} stroke='#ffe3b3' strokeWidth='5' />
				))}
				<circle r='7' fill='#ffe3b3' />
			</g>
			<path d='M1164 386H1178L1160 640H1146Z' fill='#fff' opacity='.5' />
			<rect x='944' y='369' width='252' height='5' rx='2.5' fill='#fff' opacity='.6' />
		</svg>
	);
}
