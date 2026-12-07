import { clsx } from 'clsx';
import { ButtonAttributes, ButtonShape, ButtonState } from './types';
import { DaisyColor, DaisySize, DaisyVariant } from '@/utils/universal';

const COLOR_CLASSES: Record<DaisyColor, string> = {
	default: "",
	primary: "dg-btn-primary",
	secondary: "dg-btn-secondary",
	accent: "dg-btn-accent",
	neutral: "dg-btn-neutral",
	info: "dg-btn-info",
	success: "dg-btn-success",
	warning: "dg-btn-warning",
	error: "dg-btn-error",
};

const SIZE_CLASSES: Record<DaisySize, string> = {
	xs: "dg-btn-xs",
	sm: "dg-btn-sm",
	md: "", // Medium is DaisyUI's default button size
	lg: "dg-btn-lg",
	xl: "dg-btn-xl",
};

const VARIANT_CLASSES: Record<DaisyVariant, string> = {
	solid: "", // Solid fill is default
	outline: "dg-btn-outline",
	dash: "dg-btn-dash",
	soft: "dg-btn-soft",
	ghost: "dg-btn-ghost",
};

const SHAPE_CLASSES: Record<ButtonShape, string> = {
	default: "",
	circle: "dg-btn-circle",
	square: "dg-btn-square",
};

const STATE_CLASSES: Record<ButtonState, string> = {
	default: "",
	active: "dg-btn-active",
	disabled: "dg-btn-disabled",
};

/**
 * Compiles DaisyUI class names using the configured "dg-" prefix.
 */
export function getButtonClasses(attributes: ButtonAttributes): string {
	const {
		color,
		size,
		variant,
		isWide,
		isBlock,
		shape,
		state
	} = attributes;

	return clsx(
		// Base DaisyUI button class
		"dg-btn",

		COLOR_CLASSES[color],
		SIZE_CLASSES[size],
		VARIANT_CLASSES[variant],
		SHAPE_CLASSES[shape],
		STATE_CLASSES[state],
		isWide && "dg-btn-wide",
		isBlock && "db-btn-block"
	);
}
