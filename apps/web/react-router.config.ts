import type { Config } from '@react-router/dev/config';

export default {
	appDirectory: './src/app',
	ssr: false,
	basename: '/',
	prerender: ['/', '/adatkezeles'],
} satisfies Config;
