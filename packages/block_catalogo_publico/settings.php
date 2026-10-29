<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

if ($hassiteconfig) {
    $settings = new admin_settingpage('blocksettingcatalogo_publico',
        get_string('pluginname', 'block_catalogo_publico'));
    $settings->add(new admin_setting_configcheckbox(
        'block_catalogo_publico/showtitle',
        get_string('showblocktitle', 'block_catalogo_publico'),
        get_string('showblocktitle_desc', 'block_catalogo_publico'),
        1
    ));
    $settings->add(new admin_setting_configtext(
        'block_catalogo_publico/title',
        get_string('blocktitle', 'block_catalogo_publico'),
        get_string('blocktitle_desc', 'block_catalogo_publico'),
        get_string('pluginname', 'block_catalogo_publico'),
        PARAM_TEXT
    ));
}