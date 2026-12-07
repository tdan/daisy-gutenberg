/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
import { BlockConfiguration, registerBlockType } from '@wordpress/blocks';
import metadata from "./block.json";
import { Edit } from './edit';
import { Save } from './save';
import { ButtonAttributes } from './types';

registerBlockType(metadata as BlockConfiguration<ButtonAttributes>, {
	edit: Edit,
	save: Save,
});
