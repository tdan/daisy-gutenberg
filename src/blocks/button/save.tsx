import { useBlockProps, RichText } from '@wordpress/block-editor';
import { ButtonAttributes } from './types';
import { getButtonClasses } from './utils';

interface SaveProps {
	attributes: ButtonAttributes;
}

export const Save = ({ attributes }: SaveProps): React.ReactElement => {
	const blockProps = useBlockProps.save({
		className: 'daisy-gutenberg-button-wrapper',
	});

	const buttonClasses = getButtonClasses(attributes);
	const isDisabled = attributes.state === "disabled";

	if (attributes.url) {
		return (
			<div {...blockProps}>
				<a
					href={attributes.url}
					className={buttonClasses}
					target={isDisabled ? undefined : attributes.linkTarget}
					rel={isDisabled ? undefined : attributes.rel}
					aria-disabled={isDisabled || undefined}
					tabIndex={isDisabled ? -1 : undefined}
				>
					<RichText.Content tagName="span" value={attributes.text} />
				</a>
			</div>
		);
	}

	return (
		<div {...blockProps}>
			<button type="button" className={buttonClasses} disabled={isDisabled}>
				<RichText.Content tagName="span" value={attributes.text} />
			</button>
		</div>
	);
};
