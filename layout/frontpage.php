<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

global $CFG, $OUTPUT, $PAGE;

$isloggedin = isloggedin() && !isguestuser();
$primary = new \core\navigation\output\primary($PAGE);
$primarymenu = $primary->export_for_template($PAGE->get_renderer('core'));
$logourl = \theme_moocuems\local\editorial::file_url('logo');
$compactlogourl = \theme_moocuems\local\editorial::file_url('compactlogo');
$templatecontext = [
    'output' => $OUTPUT,
    'bodyattributes' => $OUTPUT->body_attributes(['theme-moocuems-frontpage']),
    'navigation' => \theme_moocuems\local\navigation::items($isloggedin),
    'isloggedin' => $isloggedin,
    'loginurl' => (new moodle_url('/login/index.php'))->out(false),
    'loginlabel' => get_string('login', 'theme_moocuems'),
    'logourl' => $logourl ?: $OUTPUT->image_url('logo-uems-uemsvirtual-govms', 'theme_moocuems')->out(false),
    'compactlogourl' => $compactlogourl,
    'heroeyebrow' => \theme_moocuems\local\editorial::text('heroeyebrow', get_string('defaultheroeyebrow', 'theme_moocuems')),
    'herotitle' => \theme_moocuems\local\editorial::text('herotitle', get_string('defaultherotitle', 'theme_moocuems')),
    'herointro' => \theme_moocuems\local\editorial::html('herointro'),
    'heroimageurl' => \theme_moocuems\local\editorial::file_url('heroimage'),
    'heroimagealt' => \theme_moocuems\local\editorial::text('heroimagealt'),
    'institutionalcontent' => \theme_moocuems\local\editorial::html('institutionalcontent'),
    'homeurl' => $CFG->wwwroot . '/',
    // Visitors use the explicit primary login button; the core user menu is for authenticated users only.
    'usermenu' => $isloggedin ? ($primarymenu['user'] ?? false) : false,
];

echo $OUTPUT->render_from_template('theme_moocuems/frontpage', $templatecontext);
