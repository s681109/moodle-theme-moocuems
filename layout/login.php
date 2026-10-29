<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

/**
 * Authentication layout with a return link to the public home page.
 *
 * @package theme_moocuems
 */

$templatecontext = [
    'output' => $OUTPUT,
    'bodyattributes' => $OUTPUT->body_attributes(['theme-moocuems-login']),
    'homeurl' => (new moodle_url('/'))->out(false),
];

echo $OUTPUT->render_from_template('theme_moocuems/login', $templatecontext);