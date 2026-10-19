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
    return '$primary: #007e6a;' . "\n";
}

/**
 * Returns additional SCSS.
 *
 * @param theme_config $theme Theme configuration.
 * @return string
 */
function theme_moocuems_get_extra_scss($theme): string {
    return '';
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
    $allowedfileareas = ['logo', 'compactlogo', 'favicon', 'heroimage'];
    if ($context->contextlevel !== CONTEXT_SYSTEM || !in_array($filearea, $allowedfileareas, true)) {
        send_file_not_found();
    }

    $theme = theme_config::load('moocuems');
    if (!array_key_exists('cacheability', $options)) {
        $options['cacheability'] = 'public';
    }

    return $theme->setting_file_serve($filearea, $args, $forcedownload, $options);
}
