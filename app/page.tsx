import { BarScene } from './_components/bar-scene';
import { DrinkGlass } from './_components/drink-glass';
import { drinks } from './_data/drinks';

const GUTTER = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8';

const nav = [
	{ href: '#drinks', label: 'Drinks' },
	{ href: '#bartenders', label: 'Bartenders' },
	{ href: '#join', label: 'Join' },
];

export default function Home() {
	return (
		<>
			<header className='relative isolate overflow-hidden bg-wall lg:flex lg:min-h-[clamp(640px,46vw,920px)] lg:flex-col'>
				<div
					className={`${GUTTER} flex flex-wrap items-center justify-between gap-x-6 pt-4 lg:justify-start lg:gap-x-10`}
				>
					<p className='font-display text-2xl font-semibold'>
						Bartenders Hub
					</p>
					<nav aria-label='Main' className='-mx-3 flex'>
						{nav.map(({ href, label }) => (
							<a
								key={href}
								href={href}
								className='flex h-11 items-center px-3 hover:text-amber'
							>
								{label}
							</a>
						))}
					</nav>
				</div>
				<div
					className={`${GUTTER} py-10 lg:flex lg:flex-1 lg:items-center lg:pt-6 lg:pb-[12vw]`}
				>
					<div className='max-w-[32rem] lg:max-w-[27rem] xl:max-w-[32rem]'>
						<h1 className='font-display text-[clamp(2.5rem,5.4vw,4.25rem)] leading-[1.05] font-semibold text-balance'>
							Great drinks, and the people who make them
						</h1>
						<p className='mt-5 max-w-md text-lg leading-relaxed text-sand'>
							Cocktail recipes worth making, credited to the
							bartenders who created them.
						</p>
						<div className='mt-8 flex flex-wrap gap-3'>
							<a
								href='#drinks'
								className='flex h-12 items-center rounded-full bg-amber px-6 font-semibold text-night hover:bg-cream'
							>
								Browse the drinks
							</a>
							<a
								href='#bartenders'
								className='flex h-12 items-center rounded-full border border-sand/60 bg-wall px-6 font-semibold hover:border-amber hover:text-amber'
							>
								Meet the bartenders
							</a>
						</div>
					</div>
				</div>
				<BarScene className='block h-80 w-full sm:h-[50vw] lg:absolute lg:inset-0 lg:-z-10 lg:h-full' />
			</header>

			<main>
				<section id='drinks' className={`${GUTTER} py-14 lg:py-20`}>
					<h2 className='font-display text-4xl font-semibold sm:text-5xl'>
						Tonight’s featured drinks
					</h2>
					<p className='mt-3 max-w-xl text-lg text-sand'>
						Four modern classics to start with. Each recipe makes
						one drink.
					</p>
					<ul className='mt-9 grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
						{drinks.map((drink) => (
							<li
								key={drink.id}
								id={drink.id}
								className='flex min-w-0 flex-col rounded-2xl p-6'
								style={{ backgroundColor: drink.panel }}
							>
								<div className='mx-auto w-full max-w-60'>
									<DrinkGlass drink={drink} />
								</div>
								<h3 className='mt-4 font-display text-3xl font-semibold'>
									{drink.name}
								</h3>
								<p className='mt-2 leading-relaxed'>
									{drink.description}
								</p>
								<ul className='mt-5 mb-4 space-y-1.5'>
									{drink.ingredients.map(
										({ amount, item }) => (
											<li
												key={item}
												className='flex gap-3'
											>
												<span className='w-20 shrink-0 font-semibold tabular-nums'>
													{amount}
												</span>
												<span className='min-w-0'>
													{item}
												</span>
											</li>
										),
									)}
								</ul>
								<details className='group mt-auto border-t border-cream/25'>
									<summary className='flex min-h-11 cursor-pointer list-none items-center justify-between pt-2 font-semibold hover:text-amber [&::-webkit-details-marker]:hidden'>
										How to make it
										<svg
											viewBox='0 0 20 20'
											aria-hidden='true'
											className='size-5 group-open:rotate-180'
										>
											<path
												d='M4 7l6 6 6-6'
												fill='none'
												stroke='currentColor'
												strokeWidth='2.5'
												strokeLinecap='round'
												strokeLinejoin='round'
											/>
										</svg>
									</summary>
									<p className='pt-1 leading-relaxed'>
										{drink.method}
									</p>
								</details>
							</li>
						))}
					</ul>
				</section>

				<section id='bartenders' className='bg-oxblood py-14 lg:py-20'>
					<div className={GUTTER}>
						<h2 className='font-display text-4xl font-semibold sm:text-5xl'>
							The bartenders behind them
						</h2>
						<p className='mt-3 max-w-xl text-lg'>
							Each of these started with one person behind a bar.
						</p>
						<ul className='mt-8 divide-y divide-cream/25 border-y border-cream/25'>
							{drinks.map(({ id, name, creator }) => (
								<li
									key={id}
									className='grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:items-center lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,.8fr)]'
								>
									<h3 className='font-display text-3xl font-semibold lg:text-4xl'>
										{creator.name}
									</h3>
									<p>
										{[
											creator.bar,
											creator.city,
											creator.year,
										]
											.filter(Boolean)
											.join(', ')}
									</p>
									<a
										href={`#${id}`}
										className='flex min-h-11 items-center font-semibold text-amber underline underline-offset-4 hover:text-cream sm:col-span-2 lg:col-span-1 lg:justify-end'
									>
										{name}
									</a>
								</li>
							))}
						</ul>
					</div>
				</section>

				<section id='join' className='bg-wall'>
					<div className={`${GUTTER} pt-14 pb-10 lg:pt-20`}>
						<h2 className='font-display text-4xl font-semibold sm:text-5xl'>
							Pull up a stool
						</h2>
						<p className='mt-3 max-w-xl text-lg leading-relaxed text-sand'>
							Bartenders Hub is just getting started. Soon you’ll
							be able to join, set up a profile and share your own
							recipes. Sign-ups aren’t open yet.
						</p>
					</div>
					<Stools />
				</section>
			</main>

			<footer className='bg-night'>
				<div
					className={`${GUTTER} flex flex-wrap justify-between gap-x-6 gap-y-2 py-8 text-sand`}
				>
					<p className='font-display text-xl font-semibold text-cream'>
						Bartenders Hub
					</p>
					<p>Please drink responsibly.</p>
				</div>
			</footer>
		</>
	);
}

function Stools() {
	return (
		<svg
			viewBox='0 0 1440 220'
			preserveAspectRatio='xMidYMax slice'
			aria-hidden='true'
			className='block h-44 w-full sm:h-52'
		>
			<rect width='1440' height='26' fill='#7a3d22' />
			<rect width='1440' height='5' fill='#c4742f' />
			<rect y='26' width='1440' height='178' fill='#33181a' />
			<rect y='204' width='1440' height='16' fill='#1b0e12' />
			{[120, 320, 520, 720, 920, 1120, 1320].map((x) => (
				<g key={x} transform={`translate(${x} 0)`}>
					<path
						d='M-34 92L-46 208M34 92L46 208M-41 160H41'
						stroke='#c4742f'
						strokeWidth='6'
						strokeLinecap='round'
					/>
					<rect
						x='-50'
						y='70'
						width='100'
						height='26'
						rx='12'
						fill={x === 720 ? '#f3a83f' : '#7c2531'}
					/>
					<rect
						x='-40'
						y='74'
						width='80'
						height='5'
						rx='2.5'
						fill='#fff'
						opacity='.3'
					/>
				</g>
			))}
		</svg>
	);
}
