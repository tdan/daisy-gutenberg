import { useState } from '@wordpress/element';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	BlockControls,
} from '@wordpress/block-editor';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	ToolbarButton,
	Popover,
	TextControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { link as linkIcon } from '@wordpress/icons';

import { ButtonAttributes, ButtonShape } from './types';
import { getButtonClasses } from './utils';
import { ColorControl, SizeControl, VariantControl } from "@/components";
import { DAISY_COLOR_OPTIONS, DAISY_VARIANT_OPTIONS, DaisyColor, DaisySize, DaisyVariant } from '@/utils/universal';

interface EditProps {
	attributes: ButtonAttributes;
	setAttributes: (attributes: Partial<ButtonAttributes>) => void;
}

export const Edit = ({ attributes, setAttributes }: EditProps): React.ReactElement => {
	const [isLinkPickerOpen, setIsLinkPickerOpen] = useState(false);

	const blockProps = useBlockProps({
		className: 'daisy-gutenberg-button-wrapper',
	});

	const buttonClasses = getButtonClasses(attributes);

	return (
		<>
			{/* Block Toolbar: Link Settings */}
			<BlockControls>
				<ToolbarButton
					icon={linkIcon}
					title={__('Link', 'daisy-gutenberg')}
					isActive={Boolean(attributes.url)}
					onClick={() => setIsLinkPickerOpen(!isLinkPickerOpen)}
				/>
			</BlockControls>

			{/* Link Popover */}
			{isLinkPickerOpen && (
				<Popover
					onClose={() => setIsLinkPickerOpen(false)}
					focusOnMount="firstElement"
				>
					<div className="p-4 w-72 flex flex-col gap-3">
						<TextControl
							label={__('URL', 'daisy-gutenberg')}
							value={attributes.url}
							onChange={(url) => setAttributes({ url })}
							placeholder="https://..."
						/>
						<ToggleControl
							label={__('Open in new tab', 'daisy-gutenberg')}
							checked={attributes.linkTarget === '_blank'}
							onChange={(checked) =>
								setAttributes({
									linkTarget: checked ? '_blank' : '_self',
									rel: checked ? 'noopener noreferrer' : '',
								})
							}
						/>
					</div>
				</Popover>
			)}

			{/* Sidebar Inspector Controls */}
			<InspectorControls>
				<PanelBody title={__("Style & Colors", "daisy-gutenberg")} initialOpen={true}>
					<ColorControl
						value={attributes.color}
						onChange={(color) => { setAttributes({color: color as DaisyColor}) } }
						items={DAISY_COLOR_OPTIONS}
					/>
					<VariantControl
                        label={__("Appearance Variant", "daisy-gutenberg")}
                        value={attributes.variant}
                        onChange={(variant) => setAttributes({ variant: variant as DaisyVariant })}
						items={DAISY_VARIANT_OPTIONS}
					/>
				</PanelBody>

				<PanelBody title={__("Size & Layout", "daisy-gutenberg")} initialOpen={true}>
					<SizeControl
						label={__("Size", "daisy-gutenberg")}
						value={attributes.size}
						onChange={(size) => { setAttributes({ size: size as DaisySize }) }}
					/>
					<SelectControl
						label={__('Shape', 'daisy-gutenberg')}
						value={attributes.shape}
						options={[
							{ label: 'Default', value: 'default' },
							{ label: 'Circle', value: 'circle' },
							{ label: 'Square', value: 'square' },
						]}
						onChange={(shape) => setAttributes({ shape: shape as ButtonShape })}
					/>
					<ToggleControl
						label={__('Wide Button', 'daisy-gutenberg')}
						help={__('Adds more horizontal padding.', 'daisy-gutenberg')}
						checked={attributes.isWide}
						onChange={(isWide) => setAttributes({ isWide })}
					/>
					<ToggleControl
						label={__('Full Width (Block)', 'daisy-gutenberg')}
						help={__('Expands to 100% of container width.', 'daisy-gutenberg')}
						checked={attributes.isBlock}
						onChange={(isBlock) => setAttributes({ isBlock })}
					/>
				</PanelBody>
			</InspectorControls>

			{/* Editor Canvas Representation */}
			<div {...blockProps}>
				<span className={buttonClasses}>
					<RichText
						tagName="span"
						value={attributes.text}
						onChange={(text) => setAttributes({ text })}
						placeholder={__('Button text...', 'daisy-gutenberg')}
						allowedFormats={['core/bold', 'core/italic']}
					/>
				</span>
			</div>
		</>
	);
};
