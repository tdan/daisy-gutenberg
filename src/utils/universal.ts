export type DaisyColor =
	"default"
	| "primary"
	| "secondary"
	| "accent"
	| "neutral"
	| "info"
	| "success"
	| "warning"
	| "error";

export interface DaisyColorOption {
    label: string;
    value: DaisyColor;
    css?: string;
}

export const DAISY_COLOR_OPTIONS: DaisyColorOption[] = [
	{ label: "Default", value: "default", css: "var(--bg)" },
	{ label: 'Primary', value: 'primary', css: "var(--color-primary)" },
	{ label: 'Secondary', value: 'secondary', css: "var(--color-secondary)" },
	{ label: 'Accent', value: 'accent', css: "var(--color-accent)" },
	{ label: 'Neutral', value: 'neutral', css: "var(--color-neutral)" },
	{ label: 'Info', value: 'info', css: "var(--color-info)" },
	{ label: 'Success', value: 'success', css: "var(--color-success)" },
	{ label: 'Warning', value: 'warning', css: "var(--color-warning)" },
	{ label: 'Error', value: 'error', css: "var(--color-error)" },
];


export type DaisySize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export const DAISY_SIZE_OPTIONS: { label: string; value: DaisySize }[] = [
	{ label: 'XS', value: 'xs' },
	{ label: 'SM', value: 'sm' },
	{ label: 'MD', value: 'md' },
	{ label: 'LG', value: 'lg' },
	{ label: 'XL', value: 'xl' },
];


export type DaisyVariant = "solid" | "outline" | "dash" | "soft" | "ghost";

export interface DaisyVariantOptions {
	label: string;
	value: DaisyVariant;
}

export const DAISY_VARIANT_OPTIONS: DaisyVariantOptions[] = [
	{ label: "Solid", value: "solid" },
	{ label: "Outline", value: "outline" },
	{ label: "Dash", value: "dash" },
	{ label: "Soft", value: "soft" },
	{ label: "Ghost", value: "ghost" }
]
