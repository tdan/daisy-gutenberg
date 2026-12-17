<?php

/**
 * Admin Settings View
 *
 * @var array<int, string> $themes
 * @var string $current_theme
 * @var bool $is_dark_mode
 * @var string $dark_theme
 *
 * */

namespace DaisyGutenberg;

defined('ABSPATH') || exit;
?>

<div class="wrap daisy-gutenberg-admin-settings-wrap">
	<h1><?php echo esc_html(get_admin_page_title()); ?></h1>
	<p class="description">
		<?php esc_html_e("Configure your active DaisyUI themes and dark mode behavior.", "daisy-gutenberg");  ?>
	</p>

	<form method="post" action="options.php">
		<?php settings_fields("daisy_gutenberg_settings_group"); ?>

		<table class="form-table" role="presentation">
			<tr>
				<th scope="row">
					<label for="<?php echo esc_attr(DAISY_GUTENBERG_OPTION_THEME); ?>">
						<?php esc_html_e("Default DaisyUI Theme (Light)", "daisy-gutenberg"); ?>
					</label>
				</th>
				<td>
					<select name="<?php echo esc_attr(DAISY_GUTENBERG_OPTION_THEME); ?>"
						id="<?php echo esc_attr(DAISY_GUTENBERG_OPTION_THEME); ?>"
						style="min-width: 280px;">
						<?php foreach ($themes as $index => $label) : ?>
							<option value="<?php echo esc_attr($index); ?>" <?php selected($current_theme, $label); ?>>
								<?php echo esc_html(ucfirst($label)); ?>
							</option>
						<?php endforeach; ?>
					</select>
					<p class="description">
						<?php esc_html_e("The base theme applied across your website and Gutenberg canvas.", "daisy-gutenberg"); ?>
					</p>
				</td>
			</tr>

			<tr>
				<th scope="row">
					<label>
						<?php esc_html_e("Dark Theme Support", "daisy-gutenberg"); ?>
					</label>
				</th>
				<td>
					<fieldset>
						<label for="daisy_dark_mode_toggle" style="margin-left: 8px; font-weight: 500; cursor: pointer;">
							<input type="checkbox"
								   id="daisy_dark_mode_toggle"
								   name="<?php echo esc_attr(DAISY_GUTENBERG_OPTION_DARK_MODE_ENABLE); ?>"
								   value="1"
								   <?php checked($is_dark_mode, true); ?>
							/>
							<?php esc_html_e("Enable Dark Theme", "daisy-gutenberg"); ?>
						</label>
						<p class="description">
							<?php esc_html_e("Enables automatic OS preference matching and visitor theme switching.", "daisy-gutenberg"); ?>
						</p>
					</fieldset>
				</td>
			</tr>

			<tr id="daisy_dark_theme_container" style="<?php echo $is_dark_mode ? '' : 'display: none;'; ?>">
				<th scope="row">
					<label for="<?php echo esc_attr(DAISY_GUTENBERG_OPTION_DARK_THEME); ?>">
						<?php esc_html_e('Choose Dark Theme Variant:', 'daisy-gutenberg'); ?>
					</label>
				</th>
				<td>
					<select name="<?php echo esc_attr(DAISY_GUTENBERG_OPTION_DARK_THEME); ?>"
								  id="<?php echo esc_attr(DAISY_GUTENBERG_OPTION_DARK_THEME); ?>"
								  style="min-width: 280px;">
						<?php foreach ($themes as $index => $label) : ?>
							<option value="<?php echo esc_attr($index); ?>" <?php selected($dark_theme, $label); ?>>
								<?php echo esc_html(ucfirst($label)); ?>
							</option>
						<?php endforeach; ?>
					</select>
					<p class="description">
						<?php esc_html_e('The DaisyUI theme used when dark mode is activated.', 'daisy-gutenberg'); ?>
					</p>
				</td>
			</tr>
		</table>

		<?php submit_button(__('Save Theme Settings', 'daisy-gutenberg')); ?>

	</form>
</div>
