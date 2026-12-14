<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

/**
 * Authentication layout with a return link to the public home page.
 *
 * @package theme_moocuems
 */

$loginlogo = \theme_moocuems\local\editorial::file_url('loginlogo');
if ($loginlogo === '') {
    $logo = $OUTPUT->get_logo_url(null, 260);
    $loginlogo = $logo ? $logo->out(false) : '';
}

$ispasswordrecovery = $PAGE->url->get_path() === '/login/forgot_password.php';
$issignuppage = $PAGE->url->get_path() === '/login/signup.php';

$templatecontext = [
    'output' => $OUTPUT,
    'bodyattributes' => $OUTPUT->body_attributes(['theme-moocuems-login']),
    'homeurl' => (new moodle_url('/'))->out(false),
    'loginbackgroundurl' => \theme_moocuems\local\editorial::file_url('loginbackground'),
    'loginlogourl' => $loginlogo,
    'loginlogoalt' => \theme_moocuems\local\editorial::text(
        'loginlogoalt',
        get_string('configtitle', 'theme_moocuems')
    ),
    'loginintro' => $ispasswordrecovery ?
        get_string('recoverpassword', 'theme_moocuems') :
        \theme_moocuems\local\editorial::text(
            'loginintro',
            get_string('defaultloginintro', 'theme_moocuems')
        ),
    'loginintroisheading' => $ispasswordrecovery,
    'showloginintro' => !$issignuppage,
    'showsignupgroups' => $issignuppage,
    'signupcredentialstitle' => get_string('signupcredentials', 'theme_moocuems'),
    'signupdetailstitle' => get_string('signupdetails', 'theme_moocuems'),
    'signupotherfieldstitle' => get_string('signupotherfields', 'theme_moocuems'),
    'showemailhelp' => $issignuppage && \theme_moocuems\local\editorial::enabled('showemailhelp'),
    'emailhelptext' => \theme_moocuems\local\editorial::text(
        'emailhelptext',
        get_string('defaultemailhelptext', 'theme_moocuems')
    ),
];

echo $OUTPUT->render_from_template('theme_moocuems/login', $templatecontext);
