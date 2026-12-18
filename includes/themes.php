<?php
/**
 * Theme dictionary and runtime injection hooks.
 */

namespace DaisyGutenberg;

defined( 'ABSPATH' ) || exit;

/**
 * Return all 35 official DaisyUI built-in themes.
 *
 * @return array<string, string> Theme slug to human-readable label.
 */
function get_daisy_themes(): array {
	return array(
		'light',
		'dark',
		'cupcake',
		'bumblebee',
		'emerald',
		'corporate',
		'synthwave',
		'retro',
		'cyberpunk',
		'valentine',
		'halloween',
		'garden',
		'forest',
		'aqua',
		'lofi',
		'pastel',
		'fantasy',
		'wireframe',
		'black',
		'luxury',
		'dracula',
		'cmyk',
		'autumn',
		'business',
		'acid',
		'lemonade',
		'night',
		'coffee',
		'winter',
		'dim',
		'nord',
		'sunset',
		'caramellatte',
		'abyss',
		'silk',
	);
}

/**
 * Get the currently active theme slug stored in WordPress options.
 */
function get_active_theme(): string {
	$saved_theme_idx = get_option( DAISY_GUTENBERG_OPTION_THEME, 'light' );
	$all_themes  = get_daisy_themes();

	return array_key_exists( $saved_theme_idx, $all_themes ) ? $all_themes[$saved_theme_idx] : 'light';
}

/**
 * Check if dark mode is enabled
 y*/
function is_dark_mode_enabled(): bool{
	return (bool) get_option(DAISY_GUTENBERG_OPTION_DARK_MODE_ENABLE, false);
}

/**
 * Get current dark theme
 */
function get_active_dark_theme(): string {
	$saved_dark_theme_idx = get_option(DAISY_GUTENBERG_OPTION_DARK_THEME, "dark");
	$all_themes = get_daisy_themes();

	return array_key_exists($saved_dark_theme_idx, $all_themes)
			? $all_themes[$saved_dark_theme_idx]
			: "dark";
}
/**
 * Inject data-theme="<theme>" into the frontend <html> tag via language_attributes.
 */
function inject_frontend_theme_attribute( string $output ): string {
	$theme = get_active_theme();
	return $output . ' data-theme="' . esc_attr( $theme ) . '"';
}
add_filter( 'language_attributes', __NAMESPACE__ . '\inject_frontend_theme_attribute' );


/**
 * Enqueue editor canvas theme synchronization script.
 */
function enqueue_editor_theme_sync_script(): void {
	wp_enqueue_script(
		"daisy-gutenberg-editor-theme-sync",
		DAISY_GUTENBERG_URL . "assets/js/editor-theme-sync.js",
		array( "wp-block-editor" ),
		DAISY_GUTENBERG_VERSION,
		true // Load in footer
	);

	wp_localize_script(
		'daisy-gutenberg-editor-theme-sync',
		'daisyGutenbergEditorConfig',
		array(
			'activeTheme' => get_active_theme(),
		)
	);
}
add_action( 'enqueue_block_editor_assets', __NAMESPACE__ . '\enqueue_editor_theme_sync_script' );
