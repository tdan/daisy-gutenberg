<?php

/**
 * WordPress Admin Dashboard settings page and Settings API handling.
 */

namespace DaisyGutenberg;

defined('ABSPATH') || exit;

/**
 * Register plugin settings with WordPress Settings API.
 */
function register_settings(): void
{
	register_setting(
		'daisy_gutenberg_settings_group',
		DAISY_GUTENBERG_OPTION_THEME,
		array(
			'type' => 'string',
			'sanitize_callback' => function ($input) {
				$themes = get_daisy_themes();
				return array_key_exists($input, $themes) ? (int) $input : 0;
			},
			'default' => 0,
		)
	);

	register_setting(
		"daisy_gutenberg_settings_group",
		DAISY_GUTENBERG_OPTION_DARK_MODE_ENABLE,
		array(
			"type" => "boolean",
			"sanitize_callback" => "rest_sanitize_boolean",
			"default" => false
		)
	);

	register_setting(
		"daisy_gutenberg_settings_group",
		DAISY_GUTENBERG_OPTION_DARK_THEME,
		array(
			"type" => "string",
			"sanitize_callback" => function ($input) {
				$themes = get_daisy_themes();
				return array_key_exists($input, $themes) ? (int) $input : 1;
			},
			"default" => 1,
		)
	);
}
add_action('admin_init', __NAMESPACE__ . '\register_settings');

/**
 * Register settings subpage under "Settings".
 */
function add_settings_menu(): void
{
	add_options_page(
		__('Daisy Gutenberg Settings', 'daisy-gutenberg'),
		__('Daisy Gutenberg', 'daisy-gutenberg'),
		'manage_options',
		'daisy-gutenberg',
		__NAMESPACE__ . '\render_settings_page'
	);
}
add_action('admin_menu', __NAMESPACE__ . '\add_settings_menu');

/**
 * Render the settings page view.
 */
function render_settings_page(): void
{
	if (!current_user_can('manage_options')) {
		return;
	}

	$themes        = get_daisy_themes();
	$current_theme = get_active_theme();
	$is_dark_mode  = is_dark_mode_enabled();
	$dark_theme    = get_active_dark_theme();

	// Load view file
	$view_file = DAISY_GUTENBERG_PATH . "views/admin-settings.php";
	if ( file_exists( $view_file ) ) {
		require $view_file;
	}
}
