<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

global $CFG, $OUTPUT, $PAGE;

$isloggedin = isloggedin() && !isguestuser();
$primary = new \core\navigation\output\primary($PAGE);
$primarymenu = $primary->export_for_template($PAGE->get_renderer('core'));
$templatecontext = [
    'output' => $OUTPUT,
    'bodyattributes' => $OUTPUT->body_attributes(['theme-moocuems-frontpage']),
    'navigation' => \theme_moocuems\local\navigation::items($isloggedin),
    'isloggedin' => $isloggedin,
    'loginurl' => (new moodle_url('/login/index.php'))->out(false),
    'loginlabel' => get_string('login', 'theme_moocuems'),
    'logourl' => $OUTPUT->image_url('logo-uems-uemsvirtual-govms', 'theme_moocuems')->out(false),
    'homeurl' => $CFG->wwwroot . '/',
    // Visitors use the explicit primary login button; the core user menu is for authenticated users only.
    'usermenu' => $isloggedin ? ($primarymenu['user'] ?? false) : false,
];

echo $OUTPUT->render_from_template('theme_moocuems/frontpage', $templatecontext);
