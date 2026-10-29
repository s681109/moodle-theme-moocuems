<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

namespace theme_moocuems\local;

defined('MOODLE_INTERNAL') || die();

/**
 * Provides the front-page editorial settings and managed-file URLs.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class editorial {
    /** Return whether an editorial element is enabled; old installations default to visible. */
    public static function enabled(string $name): bool {
        $value = get_config('theme_moocuems', $name);
        return $value === false ? true : (bool)$value;
    }

    /**
     * Gets a front-page setting, using the supplied default for an empty setting.
     *
     * @param string $name Setting name without the component prefix.
     * @param string $default Default value.
     * @return string
     */
    public static function text(string $name, string $default = ''): string {
        $theme = \theme_config::load('moocuems');
        $value = trim((string)($theme->settings->{$name} ?? ''));

        return $value === '' ? $default : $value;
    }

    /**
     * Gets the URL for a file saved through a theme setting.
     *
     * @param string $filearea File area name.
     * @return string
     */
    public static function file_url(string $filearea): string {
        $theme = \theme_config::load('moocuems');
        $url = $theme->setting_file_url($filearea, $filearea);

        return $url ?: '';
    }

    /**
     * Formats administrator-authored HTML for the public front page.
     *
     * @param string $name Setting name without the component prefix.
     * @return string
     */
    public static function html(string $name): string {
        $content = self::text($name);
        if ($content === '') {
            return '';
        }

        return format_text($content, FORMAT_HTML, ['context' => \context_system::instance()]);
    }
}
