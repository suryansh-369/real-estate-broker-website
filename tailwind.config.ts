import type { Config } from 'tailwindcss'
export default { content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#182522', forest: '#123f37', sage: '#e8eee9', sand: '#f6f5f1' }, fontFamily: { sans: ['Arial', 'sans-serif'], serif: ['Georgia', 'serif'] } } }, plugins: [] } satisfies Config
