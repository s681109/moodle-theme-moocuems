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

        $items = [];

        if (editorial::enabled('showcataloglink')) {
            $items[] = [
                'label' => editorial::text('cataloglinktext', get_string('catalog', 'theme_moocuems')),
                'url' => self::catalog_url(),
            ];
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

        return $items;
    }

    /**
     * Gets the native administrator-configured custom menu, preserving its hierarchy.
     *
     * @param \renderer_base $output Core renderer.
     * @return array The Moodle menu nodes exported for Mustache.
     */
    public static function custom_items(\renderer_base $output): array {
        global $CFG;

        $definition = $CFG->custommenuitems ?? '';
        if ($definition === '') {
            return [];
        }
        if (!empty($CFG->filterall)) {
            $definition = \filter_manager::instance()->filter_string($definition, \context_system::instance());
        }
        $nodes = \core\output\custom_menu::convert_text_to_menu_nodes($definition, current_language());
        return self::visible_custom_items(array_map(static fn($node) => $node->export_for_template($output), $nodes));
    }

    /** Hide the catalogue's private favourites destination from visitors in the native menu. */
    public static function visible_custom_items(array $items): array {
        global $CFG;

        if (isloggedin() && !isguestuser()) {
            return $items;
        }
        $favoritepath = parse_url($CFG->wwwroot . '/local/catalogo_publico/favorites.php', PHP_URL_PATH);
        return array_values(array_filter(array_map(static function($item) {
            $item = (array)$item;
            if (isset($item['children']) && is_array($item['children'])) {
                $item['children'] = self::visible_custom_items($item['children']);
                $item['haschildren'] = !empty($item['children']);
            }
            return $item;
        }, $items), static function($item) use ($favoritepath) {
            $url = (string)($item['url'] ?? '');
            return parse_url($url, PHP_URL_PATH) !== $favoritepath;
        }));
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
