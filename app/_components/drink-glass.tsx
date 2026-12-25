import type { Drink } from '../_data/drinks';

const LEAF = 'M0 0C12-20 42-22 56-2C40 14 14 16 0 0Z';

function Leaf({ at, fill }: { at: string; fill: string }) {
	return (
		<g transform={at}>
			<path d={LEAF} fill={fill} />
			<path d='M4 0Q28-6 50-2' fill='none' stroke='#fff' strokeOpacity='.35' strokeWidth='2' />
		</g>
	);
}

function Garnish({ kind }: { kind: Drink['garnish'] }) {
	switch (kind) {
		case 'ginger':
			return (
				<g>
					<path d='M92 66L186 20' stroke='#f6e7cf' strokeWidth='3' strokeLinecap='round' />
					<path d='M128 30Q142 18 156 28Q170 36 160 50Q148 62 132 54Q118 44 128 30Z' fill='#f0c25e' />
					<path d='M134 34Q144 26 153 32Q160 40 152 46Q142 52 135 46Q130 40 134 34Z' fill='#f8dc92' />
				</g>
			);
		case 'beans':
			return (
				<g>
					{[98, 120, 142].map((x) => (
						<g key={x}>
							<ellipse cx={x} cy='65' rx='9' ry='5' fill='#3b1c10' />
							<path d={`M${x - 7} 65Q${x} 62 ${x + 7} 65`} fill='none' stroke='#8a5636' strokeWidth='1.5' />
						</g>
					))}
				</g>
			);
		case 'basil':
			return (
				<g>
					<Leaf at='translate(128 72) rotate(-112)' fill='#3f7d3c' />
					<Leaf at='translate(130 72) rotate(-62)' fill='#5c9e4b' />
					<Leaf at='translate(132 74) rotate(-20) scale(.8)' fill='#7cba5c' />
				</g>
			);
		case 'mint':
			return (
				<g>
					<Leaf at='translate(146 66) rotate(-120) scale(.7)' fill='#4d8a4a' />
					<Leaf at='translate(148 66) rotate(-70) scale(.8)' fill='#69a85c' />
					<Leaf at='translate(150 68) rotate(-24) scale(.65)' fill='#86c273' />
				</g>
			);
	}
}

export function DrinkGlass({ drink }: { drink: Drink }) {
	const { glass, garnish, liquid } = drink;

	return (
		<svg viewBox='0 0 240 220' aria-hidden='true' className='block w-full'>
			<ellipse cx='112' cy='204' rx='82' ry='8' fill='#000' opacity='.28' />
			{glass === 'rocks' ? (
				<g>
					<path d='M60 50H180L170 196Q169 204 161 204H79Q71 204 70 196Z' fill='#fff' opacity='.16' />
					<path d='M65 84H175L168 186Q167 192 161 192H79Q73 192 72 186Z' fill={liquid} />
					<path d='M65 84H104L98 192H79Q73 192 72 186Z' fill='#000' opacity='.16' />
					<g transform='rotate(-9 122 108)'>
						<rect x='90' y='72' width='66' height='66' rx='9' fill='#fff' opacity='.38' />
						<path d='M99 72H147Q156 72 156 81V90H90V81Q90 72 99 72Z' fill='#fff' opacity='.4' />
					</g>
					<Garnish kind={garnish} />
					<path d='M164 58H171L163 184H156Z' fill='#fff' opacity='.45' />
				</g>
			) : (
				<g>
					<path d='M117 118H123V194H117Z' fill='#fff' opacity='.45' />
					<ellipse cx='120' cy='198' rx='42' ry='6' fill='#fff' opacity='.4' />
					<path d='M46 48Q50 120 120 124Q190 120 194 48Z' fill='#fff' opacity='.16' />
					<path d='M49 64Q58 114 120 117Q182 114 191 64Z' fill={liquid} />
					<path d='M49 64H88Q92 102 120 117Q58 114 49 64Z' fill='#000' opacity='.16' />
					{garnish === 'beans' ? (
						<path d='M49 64H191Q189 74 185 81Q120 92 55 81Q51 74 49 64Z' fill='#d3a573' />
					) : (
						<g fill='#fff' opacity='.7'>
							<circle cx='104' cy='92' r='2.5' />
							<circle cx='124' cy='104' r='2' />
							<circle cx='136' cy='84' r='3' />
							<circle cx='116' cy='76' r='2' />
						</g>
					)}
					<Garnish kind={garnish} />
					<path d='M181 54H187Q184 90 160 106Q179 86 181 54Z' fill='#fff' opacity='.5' />
				</g>
			)}
		</svg>
	);
}
