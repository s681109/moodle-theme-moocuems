<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

/**
 * Upgrade steps for theme_moocuems.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

/**
 * Upgrade the UEMS Virtual theme.
 *
 * @param int $oldversion Previous installed version.
 * @return bool
 */
function xmldb_theme_moocuems_upgrade(int $oldversion): bool {
    global $DB;

    if ($oldversion < 2026110301) {
        // The catalogue is a dedicated region. Generic Moodle navigation and
        // administration blocks must remain in the non-rendered side region.
        $DB->set_field_select(
            'block_instances',
            'defaultregion',
            'side-pre',
            'blockname IN (:navigation, :settings) AND defaultregion = :catalogue',
            [
                'navigation' => 'navigation',
                'settings' => 'settings',
                'catalogue' => 'catalogo',
            ]
        );

        upgrade_plugin_savepoint(true, 2026110301, 'theme', 'moocuems');
    }

    return true;
}
