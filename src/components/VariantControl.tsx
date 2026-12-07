import { DAISY_VARIANT_OPTIONS, DaisyVariant, DaisyVariantOptions } from "@/utils/universal";
import { __ } from "@wordpress/i18n";
import { SelectControl } from "@wordpress/ui";
import { ReactElement } from "react";

export interface VariantControlProps {
	value: DaisyVariant;
	onChange: (appearance: DaisyVariant) => void;
	items: DaisyVariantOptions[];
	label?: string;
	help?: string;
}

export function VariantControl({
	value,
	onChange,
	label = __("Style", "daisy-gutenberg"),
	items = DAISY_VARIANT_OPTIONS,
	help
}: VariantControlProps): ReactElement {

    const selected_value = DAISY_VARIANT_OPTIONS.find((item) => item.value === value)

	return(
		<SelectControl
			label={label}
			items={items}
			value={selected_value}
			onValueChange={(selected) => onChange(selected?.value as DaisyVariant)}
		/>
	)
}
