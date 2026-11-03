<?php
// Isolated local fixtures for public detail-page access checks.
define('CLI_SCRIPT', true);
$configpath = getenv('MOODLE_CONFIG_PATH');
if (!$configpath || !is_readable($configpath)) {
    throw new RuntimeException('MOODLE_CONFIG_PATH must reference the target Moodle config.php.');
}
require($configpath);
require_once($CFG->dirroot . '/course/lib.php');

\core\session\manager::set_user(get_admin());
$category = $DB->get_record('course_categories', ['idnumber' => 'codex-ticket04-validacao'], '*', MUST_EXIST);
$shortname = 'CODEX-T05-OCULTO';
$hidden = $DB->get_record('course', ['shortname' => $shortname]);
if (!$hidden && in_array('--create', $argv, true)) {
    $hidden = create_course((object)[
        'category' => $category->id,
        'fullname' => '[TESTE T05] Dado reservado curso oculto',
        'shortname' => $shortname,
        'visible' => 0,
        'summary' => '<p>segredotesteoculto</p>',
        'summaryformat' => FORMAT_HTML,
    ]);
}
if (!$hidden || $hidden->visible || (int)$hidden->category !== (int)$category->id) {
    throw new \moodle_exception('O curso oculto de valida??o n?o existe ou n?o corresponde ao esperado.');
}
echo json_encode(['hiddenid' => (int)$hidden->id], JSON_THROW_ON_ERROR) . PHP_EOL;
