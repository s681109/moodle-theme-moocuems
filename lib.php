<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

/**
 * Theme helpers for moocuems.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

/**
 * Returns the main SCSS content.
 *
 * @param theme_config $theme Theme configuration.
 * @return string
 */
function theme_moocuems_get_main_scss_content($theme): string {
    global $CFG;

    $boostpreset = $CFG->dirroot . '/theme/boost/scss/preset/plain.scss';
    $themescss = __DIR__ . '/scss/moocuems.scss';

    return file_get_contents($boostpreset) . "\n" . file_get_contents($themescss);
}

/**
 * Returns pre SCSS variables.
 *
 * @param theme_config $theme Theme configuration.
 * @return string
 */
function theme_moocuems_get_pre_scss($theme): string {
    $primary = theme_moocuems_get_colour_setting($theme, 'brandcolor', '#007e6a');
    $link = theme_moocuems_get_colour_setting($theme, 'linkcolor', '#005648');
    $button = theme_moocuems_get_colour_setting($theme, 'buttonbrandcolor', $primary);

    $scss = '$primary: ' . $primary . ";\n";
    $scss .= '$link-color: ' . $link . ";\n";
    $scss .= '$moocuems-button-color: ' . $button . ";\n";
    $scss .= '$moocuems-nav-logo-max-width: ' .
        theme_moocuems_get_dimension_setting($theme, 'navlogomaxwidth', '20rem') . ";\n";
    $scss .= '$moocuems-hero-eyebrow-font-size: ' .
        theme_moocuems_get_dimension_setting($theme, 'heroeyebrowfontsize', '0.8rem') . ";\n";
    foreach (['success', 'info', 'warning', 'danger'] as $colour) {
        $value = theme_moocuems_get_colour_setting($theme, 'bootstrapcolor' . $colour, '');
        if ($value !== '') {
            $scss .= '$' . $colour . ': ' . $value . ";\n";
        }
    }

    return $scss . '$course-content-maxwidth: 1220px;' . "\n";
}

/**
 * Returns a validated colour configured in the theme settings.
 *
 * The native colour-picker stores hexadecimal colours. The validation here is
 * deliberately repeated before the value is inserted into SCSS.
 *
 * @param theme_config|stdClass $theme Theme configuration.
 * @param string $name Setting name without the theme component prefix.
 * @param string $default Fallback colour.
 * @return string
 */
function theme_moocuems_get_colour_setting($theme, string $name, string $default): string {
    $settings = isset($theme->settings) && is_object($theme->settings) ? $theme->settings : new stdClass();
    $value = trim((string)($settings->{$name} ?? ''));

    if (preg_match('/^#[0-9a-fA-F]{6}$/D', $value)) {
        return $value;
    }

    return $default;
}

/**
 * Returns a safe CSS length for the navigation logo.
 *
 * @param theme_config|stdClass $theme Theme configuration.
 * @param string $name Setting name without the theme component prefix.
 * @param string $default Fallback CSS length.
 * @return string
 */
function theme_moocuems_get_dimension_setting($theme, string $name, string $default): string {
    $settings = isset($theme->settings) && is_object($theme->settings) ? $theme->settings : new stdClass();
    $value = trim((string)($settings->{$name} ?? ''));

    if (preg_match('/^\d+(?:\.\d+)?(?:px|rem|em|vw|%)$/D', $value)) {
        return $value;
    }

    return $default;
}

/**
 * Returns additional SCSS.
 *
 * @param theme_config $theme Theme configuration.
 * @return string
 */
function theme_moocuems_get_extra_scss($theme): string {
    return $theme->settings->scss ?? '';
}

/**
 * Returns precompiled CSS.
 *
 * @return string
 */
function theme_moocuems_get_precompiled_css(): string {
    global $CFG;

    return file_get_contents($CFG->dirroot . '/theme/boost/style/moodle.css');
}

/**
 * Places the CPF custom profile field with the account credentials at signup.
 *
 * Core Moodle adds signup profile fields after the address fields. Moving the
 * existing QuickForm element keeps its native type, rules, submission name and
 * validation intact.
 *
 * @param MoodleQuickForm $mform The signup form.
 * @return void
 */
function theme_moocuems_extend_signup_form(MoodleQuickForm $mform): void {
    $cpf = 'profile_field_CPF';
    if (!$mform->elementExists($cpf) || !$mform->elementExists('email')) {
        return;
    }

    $categoryid = null;
    $fieldsincategory = 0;
    foreach (profile_get_signup_fields() as $field) {
        $config = (object)$field->object->get_field_config_for_external();
        if ($config->shortname === 'CPF') {
            $categoryid = $field->categoryid;
            break;
        }
    }
    foreach (profile_get_signup_fields() as $field) {
        if ($categoryid !== null && $field->categoryid === $categoryid) {
            $fieldsincategory++;
        }
    }

    $field = $mform->removeElement($cpf, false);
    $mform->insertElementBefore($field, 'email');

    // Avoid leaving an empty category heading where CPF originally appeared.
    $header = $categoryid === null ? null : 'category_' . $categoryid;
    if ($fieldsincategory === 1 && $header !== null && $mform->elementExists($header)) {
        $mform->removeElement($header);
    }
}

/**
 * Serves public files saved in the theme settings.
 *
 * @param stdClass $course Unused course record.
 * @param stdClass|null $cm Unused course-module record.
 * @param context $context Request context.
 * @param string $filearea Theme file area.
 * @param array $args Requested file path arguments.
 * @param bool $forcedownload Whether a download is forced.
 * @param array $options File serving options.
 * @return bool
 */
function theme_moocuems_pluginfile($course, $cm, $context, $filearea, $args, $forcedownload,
        array $options = []): bool {
    $allowedfileareas = ['logo', 'compactlogo', 'favicon', 'heroimage', 'footerlogo', 'loginbackground', 'loginlogo'];
    if ($context->contextlevel !== CONTEXT_SYSTEM || !in_array($filearea, $allowedfileareas, true)) {
        send_file_not_found();
    }

    $theme = theme_config::load('moocuems');
    if (!array_key_exists('cacheability', $options)) {
        $options['cacheability'] = 'public';
    }

    return $theme->setting_file_serve($filearea, $args, $forcedownload, $options);
}
