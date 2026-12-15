<?php
// This file is part of Moodle - http://moodle.org/

defined('MOODLE_INTERNAL') || die();

/** Block that embeds the reusable public catalogue showcase. */
class block_catalogo_publico extends block_base {
    /** Return the title managed in the block administration settings. */
    private static function configured_title(): string {
        return get_config('block_catalogo_publico', 'title') ?: get_string('pluginname', 'block_catalogo_publico');
    }

    public function init(): void {
        $this->title = self::configured_title();
    }

    /** Refresh the global title after Moodle has loaded this block instance. */
    public function specialization(): void {
        $this->title = self::configured_title();
    }

    /** Hide the block header when disabled in its global configuration. */
    public function hide_header(): bool {
        global $PAGE;

        // The header contains Moodle's native block action menu. Keep it available
        // while editing so administrators can hide, configure, move, or delete it.
        if ($PAGE->user_is_editing()) {
            return false;
        }
        $showtitle = get_config('block_catalogo_publico', 'showtitle');
        return $showtitle !== false && !$showtitle;
    }

    public function applicable_formats(): array {
        return ['site' => true, 'my' => false, 'course-view' => false, 'all' => false];
    }

    public function has_config(): bool {
        return true;
    }

    public function get_content(): ?stdClass {
        global $OUTPUT;

        if ($this->content !== null) {
            return $this->content;
        }
        $this->content = new stdClass();
        $this->content->text = $OUTPUT->render(new \local_catalogo_publico\output\showcase(true));
        $this->content->footer = '';
        return $this->content;
    }
}
