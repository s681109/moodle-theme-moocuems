<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

global $CFG, $OUTPUT, $PAGE;

$isloggedin = isloggedin() && !isguestuser();
$bodyclasses = ['theme-moocuems-frontpage'];
if ($PAGE->user_is_editing()) {
    $bodyclasses[] = 'editing';
}
$primary = new \core\navigation\output\primary($PAGE);
$primarymenu = $primary->export_for_template($PAGE->get_renderer('core'));
$logourl = \theme_moocuems\local\editorial::file_url('logo');
$compactlogourl = \theme_moocuems\local\editorial::file_url('compactlogo');
$customnavigation = \theme_moocuems\local\navigation::custom_items($OUTPUT);
$editorial = \theme_moocuems\local\editorial::class;
require_once($CFG->libdir . '/authlib.php');
$showsignup = !$isloggedin && $editorial::enabled('showhowstep1button') && signup_is_enabled();
$editswitch = '';
if ($isloggedin && $PAGE->user_allowed_editing()) {
    $switchid = html_writer::random_id('moocuems-editingswitch');
    $switchlabel = get_string('editmode');
    $checked = $PAGE->user_is_editing();
    $editswitch = html_writer::start_tag('form', [
        'action' => (new moodle_url('/editmode.php'))->out(false),
        'method' => 'post',
        'class' => 'd-flex align-items-center editmode-switch-form',
        'data-moocuems-editmode-form' => 'true',
    ]);
    $editswitch .= html_writer::tag('label', $switchlabel, [
        'class' => 'me-2 mb-0' . ($checked ? ' text-primary' : ''),
        'for' => $switchid,
    ]);
    $editswitch .= html_writer::start_div('custom-control custom-switch');
    $editswitch .= html_writer::empty_tag('input', [
        'type' => 'checkbox',
        'name' => 'setmode',
        'value' => '1',
        'class' => 'custom-control-input',
        'id' => $switchid,
        'checked' => $checked ? 'checked' : null,
        'data-moocuems-editing-switch' => 'true',
    ]);
    $editswitch .= html_writer::tag('span', '&nbsp;', ['class' => 'custom-control-label']);
    $editswitch .= html_writer::end_div();
    $editswitch .= html_writer::empty_tag('input', ['type' => 'hidden', 'name' => 'sesskey', 'value' => sesskey()]);
    $editswitch .= html_writer::empty_tag('input', ['type' => 'hidden', 'name' => 'pageurl', 'value' => $PAGE->url->out(false)]);
    $editswitch .= html_writer::empty_tag('input', ['type' => 'hidden', 'name' => 'context', 'value' => $PAGE->context->id]);
    $editswitch .= html_writer::end_tag('form');
}
$addblockcontrol = '';
if ($PAGE->user_is_editing() && $PAGE->user_can_edit_blocks()) {
    $addableblocks = $PAGE->blocks->get_addable_blocks();
    if (!empty($addableblocks)) {
        $selectid = html_writer::random_id('moocuems-add-catalog-block');
        $options = ['' => get_string('adddots')];
        foreach ($addableblocks as $blockname => $block) {
            $options[$blockname] = $block->title;
        }
        $formcontent = html_writer::empty_tag('input', [
            'type' => 'hidden',
            'name' => 'sesskey',
            'value' => sesskey(),
        ]);
        $formcontent .= html_writer::empty_tag('input', [
            'type' => 'hidden',
            'name' => 'redirect',
            'value' => '0',
        ]);
        $formcontent .= html_writer::empty_tag('input', [
            'type' => 'hidden',
            'name' => 'bui_blockregion',
            'value' => 'catalogo',
        ]);
        $formcontent .= html_writer::tag('label', get_string('addblock'), [
            'class' => 'd-block mb-2',
            'for' => $selectid,
        ]);
        $formcontent .= html_writer::start_div('theme-moocuems-add-catalog-block__controls');
        $formcontent .= html_writer::select($options, 'bui_addblock', '', false, [
            'id' => $selectid,
            'class' => 'custom-select theme-moocuems-add-catalog-block__select',
        ]);
        $formcontent .= html_writer::tag('button', get_string('add'), [
            'type' => 'submit',
            'class' => 'btn btn-primary theme-moocuems-add-catalog-block__submit',
        ]);
        $formcontent .= html_writer::end_div();
        $addblockcontrol = html_writer::tag('form', $formcontent, [
            'action' => (new moodle_url('/'))->out(false),
            'method' => 'get',
            'class' => 'theme-moocuems-add-catalog-block card card-body mb-3',
        ]);
    }
}
$howsteps = [];
for ($i = 1; $i <= 4; $i++) {
    if (!$editorial::enabled('showhowstep' . $i)) {
        continue;
    }
    $step = [
        'title' => $editorial::enabled('showhowstep' . $i . 'title')
            ? $editorial::text('howitworksstep' . $i . 'title', get_string('howitworksstep' . $i . 'title', 'theme_moocuems')) : '',
        'description' => $editorial::enabled('showhowstep' . $i . 'description')
            ? $editorial::text('howitworksstep' . $i . 'description', get_string('howitworksstep' . $i . 'description', 'theme_moocuems')) : '',
        'signupurl' => $i === 1 && $showsignup ? (new moodle_url('/login/signup.php'))->out(false) : '',
        'signuptext' => $editorial::text('howstep1buttontext', get_string('defaulthowstep1button', 'theme_moocuems')),
    ];
    if ($step['title'] !== '' || $step['description'] !== '' || $step['signupurl'] !== '') {
        $howsteps[] = $step;
    }
}
$templatecontext = [
    'output' => $OUTPUT,
    'catalogblocks' => $OUTPUT->blocks('catalogo'),
    'addblockcontrol' => $addblockcontrol,
    'bodyattributes' => $OUTPUT->body_attributes($bodyclasses),
    'navigation' => \theme_moocuems\local\navigation::items($isloggedin),
    'customnavigation' => $customnavigation,
    'isloggedin' => $isloggedin,
    'loginurl' => (new moodle_url('/login/index.php'))->out(false),
    'loginlabel' => get_string('login', 'theme_moocuems'),
    'logourl' => $logourl ?: $OUTPUT->image_url('logo-uems-uemsvirtual-govms', 'theme_moocuems')->out(false),
    'compactlogourl' => $compactlogourl,
    'heroeyebrow' => \theme_moocuems\local\editorial::text('heroeyebrow', get_string('defaultheroeyebrow', 'theme_moocuems')),
    'herotitle' => \theme_moocuems\local\editorial::text('herotitle', get_string('defaultherotitle', 'theme_moocuems')),
    'herointro' => \theme_moocuems\local\editorial::html('herointro'),
    'showheroeyebrow' => $editorial::enabled('showheroeyebrow'),
    'showherotitle' => $editorial::enabled('showherotitle'),
    'showherointro' => $editorial::enabled('showherointro'),
    'showherobutton' => $editorial::enabled('showherobutton'),
    'showinstitutionalcontent' => $editorial::enabled('showinstitutionalcontent'),
    'showcatalogtitle' => $editorial::enabled('showcatalogtitle'),
    'herobuttontext' => $editorial::text('herobuttontext', get_string('explorecourses', 'theme_moocuems')),
    'herobuttonurl' => \theme_moocuems\local\navigation::catalog_url(),
    'showhowitworks' => $editorial::enabled('showhowitworks'),
    'showhowtitle' => $editorial::enabled('showhowtitle'),
    'showhowintro' => $editorial::enabled('showhowintro'),
    'howtitle' => $editorial::text('howitworks', get_string('howitworks', 'theme_moocuems')),
    'howintro' => $editorial::text('howitworksintro', get_string('howitworksintro', 'theme_moocuems')),
    'howsteps' => $howsteps,
    'hashowsteps' => !empty($howsteps),
    'heroimageurl' => \theme_moocuems\local\editorial::file_url('heroimage'),
    'heroimagealt' => \theme_moocuems\local\editorial::text('heroimagealt'),
    'institutionalcontent' => \theme_moocuems\local\editorial::html('institutionalcontent'),
    'homeurl' => $CFG->wwwroot . '/',
    // Moodle's page renderer requires this placeholder. The template keeps it
    // hidden because this front page exposes the dedicated catalogue region.
    'hiddenmaincontent' => $OUTPUT->main_content(),
    'usermenu' => $isloggedin ? ($primarymenu['user'] ?? false) : false,
    // The theme owns the edit switch, so render Moodle's native control here.
    'editswitch' => $editswitch,
];

echo $OUTPUT->render_from_template('theme_moocuems/frontpage', $templatecontext);
