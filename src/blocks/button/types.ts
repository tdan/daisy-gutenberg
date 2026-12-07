import { DaisyColor, DaisySize, DaisyVariant } from "@/utils/universal";

export type ButtonShape = "default" | "circle" | "square";
export type ButtonState = "default" | "active" | "disabled";

export interface ButtonAttributes extends Record<string, unknown>{
	text: string;
	url: string;
	linkTarget: '_self' | '_blank';
	rel: string;
	color: DaisyColor;
	size: DaisySize;
	variant: DaisyVariant;
	isWide: boolean;
	isBlock: boolean;
	shape: ButtonShape;
  	state: ButtonState;
}
