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
    $page->add(new admin_setting_configcheckbox(
        'theme_moocuems/showcataloglink',
        get_string('showcataloglink', 'theme_moocuems'),
        get_string('showcataloglinkdesc', 'theme_moocuems'),
        1
    ));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/cataloglinktext',
        get_string('cataloglinktext', 'theme_moocuems'),
        get_string('cataloglinktextdesc', 'theme_moocuems'),
        get_string('catalog', 'theme_moocuems'),
        PARAM_TEXT
    ));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/catalogurl',
        get_string('catalogurl', 'theme_moocuems'),
        get_string('catalogurldesc', 'theme_moocuems'),
        '/local/catalogo_publico/index.php',
        PARAM_LOCALURL
    ));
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

    $page = new admin_settingpage('theme_moocuems_colours', get_string('colourssettings', 'theme_moocuems'));
    $page->add(new admin_setting_heading(
        'theme_moocuems/brandcoloursheading',
        get_string('brandcoloursheading', 'theme_moocuems'),
        get_string('brandcoloursheadingdesc', 'theme_moocuems')
    ));
    foreach ([
        'brandcolor' => ['brandcolor', 'brandcolordesc', '#007e6a'],
        'linkcolor' => ['linkcolor', 'linkcolordesc', '#005648'],
        'buttonbrandcolor' => ['buttonbrandcolor', 'buttonbrandcolordesc', ''],
    ] as $name => [$title, $description, $default]) {
        $setting = new admin_setting_configcolourpicker(
            'theme_moocuems/' . $name,
            get_string($title, 'theme_moocuems'),
            get_string($description, 'theme_moocuems'),
            $default
        );
        $setting->set_updatedcallback('theme_reset_all_caches');
        $page->add($setting);
    }
    $page->add(new admin_setting_heading(
        'theme_moocuems/bootstrapcoloursheading',
        get_string('bootstrapcoloursheading', 'theme_moocuems'),
        get_string('bootstrapcoloursheadingdesc', 'theme_moocuems')
    ));
    foreach (['success', 'info', 'warning', 'danger'] as $colour) {
        $setting = new admin_setting_configcolourpicker(
            'theme_moocuems/bootstrapcolor' . $colour,
            get_string('bootstrapcolor' . $colour, 'theme_moocuems'),
            get_string('bootstrapcolor' . $colour . 'desc', 'theme_moocuems'),
            ''
        );
        $setting->set_updatedcallback('theme_reset_all_caches');
        $page->add($setting);
    }
    $page->add(new admin_setting_heading(
        'theme_moocuems/navbarheading',
        get_string('navbarheading', 'theme_moocuems'),
        get_string('navbarheadingdesc', 'theme_moocuems')
    ));
    $navlogosize = new admin_setting_configtext(
        'theme_moocuems/navlogomaxwidth',
        get_string('navlogomaxwidth', 'theme_moocuems'),
        get_string('navlogomaxwidthdesc', 'theme_moocuems'),
        '20rem',
        PARAM_TEXT
    );
    $navlogosize->set_updatedcallback('theme_reset_all_caches');
    $page->add($navlogosize);
    $settings->add($page);

    $page = new admin_settingpage('theme_moocuems_editorial', get_string('editorialsettings', 'theme_moocuems'));
    foreach (['showheroeyebrow', 'showherotitle', 'showherointro', 'showherobutton', 'showinstitutionalcontent'] as $name) {
        $page->add(new admin_setting_configcheckbox('theme_moocuems/' . $name,
            get_string($name, 'theme_moocuems'), '', 1));
    }
    $page->add(new admin_setting_configtext(
        'theme_moocuems/heroeyebrow',
        get_string('heroeyebrow', 'theme_moocuems'),
        get_string('heroeyebrowdesc', 'theme_moocuems'),
        get_string('defaultheroeyebrow', 'theme_moocuems'),
        PARAM_TEXT
    ));
    $heroeyebrowsize = new admin_setting_configtext(
        'theme_moocuems/heroeyebrowfontsize',
        get_string('heroeyebrowfontsize', 'theme_moocuems'),
        get_string('heroeyebrowfontsizedesc', 'theme_moocuems'),
        '0.8rem',
        PARAM_TEXT
    );
    $heroeyebrowsize->set_updatedcallback('theme_reset_all_caches');
    $page->add($heroeyebrowsize);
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
    $page->add(new admin_setting_configtext('theme_moocuems/herobuttontext',
        get_string('herobuttontext', 'theme_moocuems'), '', get_string('explorecourses', 'theme_moocuems'), PARAM_TEXT));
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

    $page = new admin_settingpage('theme_moocuems_homecontent', get_string('homecontentsettings', 'theme_moocuems'));
    $page->add(new admin_setting_configcheckbox('theme_moocuems/showcatalogtitle',
        get_string('showcatalogtitle', 'theme_moocuems'), get_string('showcatalogtitledesc', 'theme_moocuems'), 1));
    $page->add(new admin_setting_configtext('theme_moocuems/catalogtitle',
        get_string('catalogtitle', 'theme_moocuems'), get_string('catalogtitledesc', 'theme_moocuems'), '', PARAM_TEXT));
    foreach (['showhowitworks', 'showhowtitle', 'showhowintro', 'showhowstep1', 'showhowstep2', 'showhowstep3', 'showhowstep4',
            'showhowstep1button',
            'showhowstep1title', 'showhowstep1description', 'showhowstep2title', 'showhowstep2description',
            'showhowstep3title', 'showhowstep3description', 'showhowstep4title', 'showhowstep4description'] as $name) {
        $page->add(new admin_setting_configcheckbox('theme_moocuems/' . $name,
            get_string($name, 'theme_moocuems'), '', 1));
    }
    foreach (['howitworks', 'howitworksintro', 'howitworksstep1title', 'howitworksstep1description',
            'howitworksstep2title', 'howitworksstep2description', 'howitworksstep3title',
            'howitworksstep3description', 'howitworksstep4title', 'howitworksstep4description'] as $name) {
        $page->add(new admin_setting_configtext('theme_moocuems/' . $name,
            get_string($name . 'setting', 'theme_moocuems'), '', get_string($name, 'theme_moocuems'), PARAM_TEXT));
    }
    $page->add(new admin_setting_configtext('theme_moocuems/howstep1buttontext',
        get_string('howstep1buttontext', 'theme_moocuems'), get_string('howstep1buttondesc', 'theme_moocuems'),
        get_string('defaulthowstep1button', 'theme_moocuems'), PARAM_TEXT));
    $settings->add($page);

    $page = new admin_settingpage('theme_moocuems_footer', get_string('footersettings', 'theme_moocuems'));
    $page->add(new admin_setting_configcheckbox('theme_moocuems/showfooter',
        get_string('showfooterinstitutional', 'theme_moocuems'), '', 1));
    $page->add(new admin_setting_configcheckbox('theme_moocuems/showfooterlogo',
        get_string('showfooterlogo', 'theme_moocuems'), '', 1));
    $page->add(new admin_setting_configcheckbox('theme_moocuems/showfooterbacktotop',
        get_string('showfooterbacktotop', 'theme_moocuems'), '', 1));
    $page->add(new admin_setting_configtext('theme_moocuems/footerbacktotoptext',
        get_string('footerbacktotoptext', 'theme_moocuems'), '',
        get_string('footerbacktotopdefault', 'theme_moocuems'), PARAM_TEXT));
    $page->add(new admin_setting_configstoredfile('theme_moocuems/footerlogo',
        get_string('footerlogo', 'theme_moocuems'), get_string('footerlogodesc', 'theme_moocuems'), 'footerlogo', 0, $imageoptions));
    $page->add(new admin_setting_configtext('theme_moocuems/footerlogoalt',
        get_string('footerlogoalt', 'theme_moocuems'), '', get_string('footerlogodefaultalt', 'theme_moocuems'), PARAM_TEXT));
    $page->add(new admin_setting_heading('theme_moocuems/footercopyrightinfo',
        get_string('footercopyrightheading', 'theme_moocuems'), get_string('footercopyrightdesc', 'theme_moocuems')));
    $page->add(new admin_setting_configcheckbox('theme_moocuems/showfootercopyright',
        get_string('showfootercopyright', 'theme_moocuems'), '', 0));
    $page->add(new admin_setting_configtext('theme_moocuems/footercopyrighttext',
        get_string('footercopyrighttext', 'theme_moocuems'), get_string('footercopyrighttextdesc', 'theme_moocuems'),
        get_string('footercopyrightdefault', 'theme_moocuems'), PARAM_TEXT));
    $page->add(new admin_setting_configtext('theme_moocuems/footercopyrightlinklabel',
        get_string('footercopyrightlinklabel', 'theme_moocuems'), '', '', PARAM_TEXT));
    $page->add(new admin_setting_configtext('theme_moocuems/footercopyrightlinkurl',
        get_string('footercopyrightlinkurl', 'theme_moocuems'), '', '', PARAM_URL));
    $page->add(new admin_setting_configcheckbox('theme_moocuems/showfooterpoweredbymoodle',
        get_string('showfooterpoweredbymoodle', 'theme_moocuems'), '', 0));
    for ($column = 1; $column <= 3; $column++) {
        $page->add(new admin_setting_heading('theme_moocuems/footercolumn' . $column . 'info',
            get_string('footercolumn', 'theme_moocuems', $column), get_string('footerlinksdesc', 'theme_moocuems')));
        $page->add(new admin_setting_configcheckbox('theme_moocuems/showfootercolumn' . $column,
            get_string('showfootercolumn', 'theme_moocuems', $column), '', 1));
        $page->add(new admin_setting_configtext('theme_moocuems/footercolumn' . $column . 'title',
            get_string('footercolumntitle', 'theme_moocuems', $column), '',
            get_string('footercolumndefault' . $column, 'theme_moocuems'), PARAM_TEXT));
        for ($position = 1; $position <= 10; $position++) {
            $name = 'theme_moocuems/footer' . $column . 'link' . $position;
            $page->add(new admin_setting_configtext($name . 'label',
                get_string('footerlinklabel', 'theme_moocuems', $position), '', '', PARAM_TEXT));
            $page->add(new admin_setting_configtext($name . 'url',
                get_string('footerlinkurl', 'theme_moocuems', $position), '', '', PARAM_RAW_TRIMMED));
        }
    }
    $settings->add($page);

    $page = new admin_settingpage('theme_moocuems_login', get_string('loginsettings', 'theme_moocuems'));
    $loginbackground = new admin_setting_configstoredfile(
        'theme_moocuems/loginbackground',
        get_string('loginbackground', 'theme_moocuems'),
        get_string('loginbackgrounddesc', 'theme_moocuems'),
        'loginbackground',
        0,
        $imageoptions
    );
    $loginbackground->set_updatedcallback('theme_reset_all_caches');
    $page->add($loginbackground);
    $loginlogo = new admin_setting_configstoredfile(
        'theme_moocuems/loginlogo',
        get_string('loginlogo', 'theme_moocuems'),
        get_string('loginlogodesc', 'theme_moocuems'),
        'loginlogo',
        0,
        $imageoptions
    );
    $loginlogo->set_updatedcallback('theme_reset_all_caches');
    $page->add($loginlogo);
    $page->add(new admin_setting_configtext(
        'theme_moocuems/loginlogoalt',
        get_string('loginlogoalt', 'theme_moocuems'),
        get_string('loginlogoaltdesc', 'theme_moocuems'),
        get_string('configtitle', 'theme_moocuems'),
        PARAM_TEXT
    ));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/loginintro',
        get_string('loginintro', 'theme_moocuems'),
        get_string('loginintrodesc', 'theme_moocuems'),
        get_string('defaultloginintro', 'theme_moocuems'),
        PARAM_TEXT
    ));
    $page->add(new admin_setting_configcheckbox(
        'theme_moocuems/showemailhelp',
        get_string('showemailhelp', 'theme_moocuems'),
        '',
        1
    ));
    $page->add(new admin_setting_configtext(
        'theme_moocuems/emailhelptext',
        get_string('emailhelptext', 'theme_moocuems'),
        get_string('emailhelptextdesc', 'theme_moocuems'),
        get_string('defaultemailhelptext', 'theme_moocuems'),
        PARAM_TEXT
    ));
    $settings->add($page);

    $page = new admin_settingpage(
        'theme_moocuems_customcss',
        get_string('customcsssettings', 'theme_moocuems')
    );
    $setting = new admin_setting_scsscode(
        'theme_moocuems/scss',
        get_string('customcss', 'theme_moocuems'),
        get_string('customcssdesc', 'theme_moocuems'),
        '',
        PARAM_RAW
    );
    $setting->set_updatedcallback('theme_reset_all_caches');
    $page->add($setting);
    $settings->add($page);
}
