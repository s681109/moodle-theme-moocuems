<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

/**
 * Theme settings for theme_moocuems.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

if ($ADMIN->fulltree) {
    $settings = new theme_boost_admin_settingspage_tabs(
        'themesettingmoocuems',
        get_string('configtitle', 'theme_moocuems')
    );
    $page = new admin_settingpage('theme_moocuems_navigation', get_string('navigationsettings', 'theme_moocuems'));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/catalogurl',
        get_string('catalogurl', 'theme_moocuems'),
        get_string('catalogurldesc', 'theme_moocuems'),
        '/local/catalogo_publico/index.php',
        PARAM_LOCALURL
    ));
    $settings->add($page);
}
