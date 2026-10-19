<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

global $CFG, $OUTPUT, $PAGE;

$isloggedin = isloggedin() && !isguestuser();
if ($isloggedin) {
    // The legacy renderer retains the user's display name; queue the module it normally receives from the core template.
    $PAGE->requires->js_call_amd('core/usermenu', 'init');
}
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
    'usermenuhtml' => $isloggedin ? $OUTPUT->user_menu() : '',
];

echo $OUTPUT->render_from_template('theme_moocuems/frontpage', $templatecontext);
