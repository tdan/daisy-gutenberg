import { DAISY_COLOR_OPTIONS, DaisyColor, DaisyColorOption } from "@/utils/universal";
import { SelectControl } from "@wordpress/ui";
import { __ } from "@wordpress/i18n";
import React from "react";

export interface ColorControlProps {
	value: DaisyColor;
	onChange: (color: DaisyColor) => void;
	label?: string;
	items: DaisyColorOption[];
	helpString?: string;
}

export function ColorControl({
	value,
	onChange,
	label =  __("Color", "daisy-gutenberg"),
	items = DAISY_COLOR_OPTIONS,
	helpString,
}: ColorControlProps): React.ReactElement {

	const selected_value = DAISY_COLOR_OPTIONS.find((item) => item.value === value);

	return(
		<SelectControl
			label={label}
			value={selected_value}
			items={items}
			onValueChange={(selected) => onChange(selected?.value as DaisyColor)}
		/>
	)
}
