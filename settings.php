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

    $page = new admin_settingpage('theme_moocuems_menu', get_string('menusettings', 'theme_moocuems'));
    $page->add(new admin_setting_heading(
        'theme_moocuems/menuitemsinfo',
        get_string('custommenuitems', 'theme_moocuems'),
        get_string('custommenuitemsdesc', 'theme_moocuems')
    ));
    for ($position = 1; $position <= 5; $position++) {
        $page->add(new admin_setting_configtext(
            'theme_moocuems/menuitem' . $position . 'label',
            get_string('menuitemlabel', 'theme_moocuems', $position),
            get_string('menuitemlabeldesc', 'theme_moocuems'),
            '',
            PARAM_TEXT
        ));
        $page->add(new admin_setting_configtext(
            'theme_moocuems/menuitem' . $position . 'url',
            get_string('menuitemurl', 'theme_moocuems', $position),
            get_string('menuitemurldesc', 'theme_moocuems'),
            '',
            PARAM_URL
        ));
    }
    $settings->add($page);

    $imageoptions = [
        'accepted_types' => ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg'],
        'maxfiles' => 1,
    ];
    $page = new admin_settingpage('theme_moocuems_branding', get_string('brandingsettings', 'theme_moocuems'));
    $page->add(new admin_setting_configstoredfile(
        'theme_moocuems/logo',
        get_string('logo', 'theme_moocuems'),
        get_string('logodesc', 'theme_moocuems'),
        'logo',
        0,
        $imageoptions
    ));
    $page->add(new admin_setting_configstoredfile(
        'theme_moocuems/compactlogo',
        get_string('compactlogo', 'theme_moocuems'),
        get_string('compactlogodesc', 'theme_moocuems'),
        'compactlogo',
        0,
        $imageoptions
    ));
    $page->add(new admin_setting_configstoredfile(
        'theme_moocuems/favicon',
        get_string('favicon', 'theme_moocuems'),
        get_string('favicondesc', 'theme_moocuems'),
        'favicon',
        0,
        ['accepted_types' => ['.ico', '.png', '.svg'], 'maxfiles' => 1]
    ));
    $settings->add($page);

    $page = new admin_settingpage('theme_moocuems_editorial', get_string('editorialsettings', 'theme_moocuems'));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/heroeyebrow',
        get_string('heroeyebrow', 'theme_moocuems'),
        get_string('heroeyebrowdesc', 'theme_moocuems'),
        get_string('defaultheroeyebrow', 'theme_moocuems'),
        PARAM_TEXT
    ));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/herotitle',
        get_string('herotitle', 'theme_moocuems'),
        get_string('herotitledesc', 'theme_moocuems'),
        get_string('defaultherotitle', 'theme_moocuems'),
        PARAM_TEXT
    ));
    $page->add(new admin_setting_confightmleditor(
        'theme_moocuems/herointro',
        get_string('herointro', 'theme_moocuems'),
        get_string('herointrodesc', 'theme_moocuems'),
        ''
    ));
    $page->add(new admin_setting_configstoredfile(
        'theme_moocuems/heroimage',
        get_string('heroimage', 'theme_moocuems'),
        get_string('heroimagedesc', 'theme_moocuems'),
        'heroimage',
        0,
        $imageoptions
    ));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/heroimagealt',
        get_string('heroimagealt', 'theme_moocuems'),
        get_string('heroimagealtdesc', 'theme_moocuems'),
        '',
        PARAM_TEXT
    ));
    $page->add(new admin_setting_confightmleditor(
        'theme_moocuems/institutionalcontent',
        get_string('institutionalcontent', 'theme_moocuems'),
        get_string('institutionalcontentdesc', 'theme_moocuems'),
        ''
    ));
    $settings->add($page);
}
