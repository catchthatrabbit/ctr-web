export const pools = {
	AIDEN: { name: 'Aiden', description: 'Germany · Austria · Switzerland', server: 'aiden.catchthatrabbit.com', api: 'https://api-aiden.catchthatrabbit.com' },
	WESLEY: { name: 'Wesley', description: 'Finland · Norway · Sweden', server: 'wesley.catchthatrabbit.com', api: 'https://api-wesley.catchthatrabbit.com' },
	HARPER: { name: 'Harper', description: 'Singapore · Thailand · Philippines', server: 'harper.catchthatrabbit.com', api: 'https://api-harper.catchthatrabbit.com' },
	ROWAN: { name: 'Rowan', description: 'Hong Kong · China · Japan', server: 'rowan.catchthatrabbit.com', api: 'https://api-rowan.catchthatrabbit.com' },
	ELLIS: { name: 'Ellis', description: 'United States · Mexico · Brazil', server: 'ellis.catchthatrabbit.com', api: 'https://api-ellis.catchthatrabbit.com' }
} as const;

export type Region = keyof typeof pools;
export const regions = Object.keys(pools) as Region[];
export const isRegion = (value: string): value is Region => value in pools;

export const formatHashrate = (value: number) => {
	if (!Number.isFinite(value)) return '—';
	const units = ['H/s', 'KH/s', 'MH/s', 'GH/s', 'TH/s'];
	let n = value;
	let i = 0;
	while (Math.abs(n) >= 1000 && i < units.length - 1) { n /= 1000; i++; }
	return `${new Intl.NumberFormat('en', { maximumFractionDigits: 2 }).format(n)} ${units[i]}`;
};

export const formatXcb = (value: number | string | undefined, unit: 'nucle' | 'core' = 'nucle') => {
	const n = Number(value ?? 0);
	return `${new Intl.NumberFormat('en', { maximumFractionDigits: 5 }).format(n / (unit === 'core' ? 1e18 : 1e9))} XCB`;
};

export const formatDate = (value: number | string | undefined) => {
	const n = Number(value);
	if (!n) return '—';
	return new Date(n < 1e12 ? n * 1000 : n).toLocaleString();
};
