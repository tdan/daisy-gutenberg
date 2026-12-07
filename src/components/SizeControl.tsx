import { DAISY_SIZE_OPTIONS, DaisySize } from "@/utils/universal";
import { Button } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { Stack, Text } from "@wordpress/ui";
import { ReactElement } from "react";

export interface SizeControlProps {
	value: DaisySize;
	onChange: (size: DaisySize) => void;
	label?: string;
	help?: string;
}

export function SizeControl({
	value,
	onChange,
	label = __("Size", "daisy-gutenberg"),
	help
}: SizeControlProps): ReactElement {
	return(
		<>
		<Text variant="body-md">
			{label.toUpperCase()}
		</Text>
		<Text variant="body-sm">
			{help}
		</Text>
		<Stack
			align="center"
			gap="md"
			justify="space-between"
		>
			{DAISY_SIZE_OPTIONS.map((opt) => {
				const isSelected = value === opt.value;
				return (
					<Button
						key={opt.value}
						variant={isSelected ? "primary" : "secondary"}
						size="compact"
						isPressed={isSelected}
						onClick={() => onChange(opt.value)}
					>
						{opt.label}
					</Button>
				)
			})}
		</Stack>
		</>
	)
}
