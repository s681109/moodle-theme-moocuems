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
 * Provides the public navigation seam for the theme.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class navigation {
    /**
     * Builds the primary navigation items for an authentication state.
     *
     * @param bool $isloggedin Whether the user is authenticated.
     * @return array<int, array{label: string, url: string}>
     */
    public static function items(bool $isloggedin): array {
        global $CFG;

        $items = [
            [
                'label' => get_string('catalog', 'theme_moocuems'),
                'url' => self::catalog_url(),
            ],
            [
                'label' => get_string('howitworks', 'theme_moocuems'),
                'url' => $CFG->wwwroot . '/#como-funciona',
            ],
            [
                'label' => get_string('about', 'theme_moocuems'),
                'url' => $CFG->wwwroot . '/#sobre',
            ],
        ];

        foreach (self::custom_items() as $item) {
            $items[] = $item;
        }

        if ($isloggedin && has_capability('moodle/site:config', \context_system::instance())) {
            $items[] = [
                'label' => get_string('siteadministration', 'theme_moocuems'),
                'url' => $CFG->wwwroot . '/admin/search.php',
            ];
        }

        if ($isloggedin) {
            $items[] = [
                'label' => get_string('mycourses', 'theme_moocuems'),
                'url' => $CFG->wwwroot . '/my/courses.php',
            ];
        }

        $items[] = [
            'label' => get_string('validatecertificate', 'theme_moocuems'),
            'url' => $CFG->wwwroot . '/admin/tool/certificate/index.php',
        ];

        return $items;
    }

    /**
     * Gets the administrator-configured optional navigation links.
     *
     * @return array<int, array{label: string, url: string}>
     */
    private static function custom_items(): array {
        $items = [];

        for ($position = 1; $position <= 5; $position++) {
            $label = trim((string)get_config('theme_moocuems', 'menuitem' . $position . 'label'));
            $url = trim((string)get_config('theme_moocuems', 'menuitem' . $position . 'url'));
            $url = clean_param($url, PARAM_URL);

            if ($label === '' || $url === '') {
                continue;
            }

            $items[] = ['label' => $label, 'url' => $url];
        }

        return $items;
    }

    /**
     * Gets the configured public catalog URL.
     *
     * @return string
     */
    public static function catalog_url(): string {
        global $CFG;

        $path = (string) get_config('theme_moocuems', 'catalogurl');
        if ($path === '') {
            $path = '/local/catalogo_publico/index.php';
        }

        if (preg_match('/^https?:\/\//i', $path)) {
            return $path;
        }

        return $CFG->wwwroot . '/' . ltrim($path, '/');
    }
}
