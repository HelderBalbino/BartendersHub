export type Drink = {
	id: string;
	name: string;
	description: string;
	glass: 'rocks' | 'coupe';
	garnish: 'ginger' | 'beans' | 'basil' | 'mint';
	liquid: string;
	panel: string;
	ingredients: { amount: string; item: string }[];
	method: string;
	creator: { name: string; bar?: string; city: string; year: string };
};

export const drinks: Drink[] = [
	{
		id: 'penicillin',
		name: 'Penicillin',
		description: 'Smoky, gingery and sharp, with honey to round it off.',
		glass: 'rocks',
		garnish: 'ginger',
		liquid: '#e2a03a',
		panel: '#55300f',
		ingredients: [
			{ amount: '60 ml', item: 'blended Scotch' },
			{ amount: '22.5 ml', item: 'lemon juice' },
			{ amount: '22.5 ml', item: 'honey syrup' },
			{ amount: '7.5 ml', item: 'smoky Islay Scotch' },
			{ amount: '2–3 slices', item: 'fresh ginger' },
		],
		method: 'Muddle the ginger, add everything except the Islay Scotch, and shake with ice. Double strain over fresh ice, then float the Islay Scotch on top. Garnish with candied ginger.',
		creator: {
			name: 'Sam Ross',
			bar: 'Milk & Honey',
			city: 'New York',
			year: '2005',
		},
	},
	{
		id: 'espresso-martini',
		name: 'Espresso Martini',
		description: 'Cold, strong coffee under a thick layer of foam.',
		glass: 'coupe',
		garnish: 'beans',
		liquid: '#2a120b',
		panel: '#6a3a28',
		ingredients: [
			{ amount: '50 ml', item: 'vodka' },
			{ amount: '30 ml', item: 'coffee liqueur' },
			{ amount: '10 ml', item: 'sugar syrup' },
			{ amount: '1 shot', item: 'strong espresso' },
		],
		method: 'Shake everything hard with ice so the espresso foams up. Strain into a chilled glass and float three coffee beans on top.',
		creator: { name: 'Dick Bradsell', city: 'London', year: '1980s' },
	},
	{
		id: 'gin-basil-smash',
		name: 'Gin Basil Smash',
		description: 'A gin sour with a big handful of fresh basil.',
		glass: 'rocks',
		garnish: 'basil',
		liquid: '#8fb044',
		panel: '#24402b',
		ingredients: [
			{ amount: '60 ml', item: 'gin' },
			{ amount: '22.5 ml', item: 'lemon juice' },
			{ amount: '22.5 ml', item: 'sugar syrup' },
			{ amount: '10', item: 'basil leaves' },
		],
		method: 'Muddle the basil with the lemon juice, add the rest, and shake hard with ice. Double strain over fresh ice and garnish with basil.',
		creator: {
			name: 'Jörg Meyer',
			bar: 'Le Lion',
			city: 'Hamburg',
			year: '2008',
		},
	},
	{
		id: 'old-cuban',
		name: 'Old Cuban',
		description: 'Aged rum, mint and lime, finished with bubbles.',
		glass: 'coupe',
		garnish: 'mint',
		liquid: '#dcb352',
		panel: '#4b3b12',
		ingredients: [
			{ amount: '45 ml', item: 'aged rum' },
			{ amount: '22.5 ml', item: 'lime juice' },
			{ amount: '30 ml', item: 'sugar syrup' },
			{ amount: '2 dashes', item: 'Angostura bitters' },
			{ amount: '6–8', item: 'mint leaves' },
			{ amount: '60 ml', item: 'brut Champagne' },
		],
		method: 'Shake everything except the Champagne with ice. Strain into a chilled glass, top with the Champagne and garnish with mint.',
		creator: {
			name: 'Audrey Saunders',
			city: 'New York',
			year: 'early 2000s',
		},
	},
];
