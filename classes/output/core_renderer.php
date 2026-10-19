<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

namespace theme_moocuems\output;

defined('MOODLE_INTERNAL') || die();

/**
 * Theme renderer customisations.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class core_renderer extends \theme_boost\output\core_renderer {
    /**
     * Returns the configured theme favicon when present.
     *
     * @return \moodle_url
     */
    public function favicon() {
        global $CFG;

        $theme = \theme_config::load('moocuems');
        $favicon = $theme->setting_file_url('favicon', 'favicon');
        if ($favicon) {
            $host = preg_replace('|^https?://|i', '//', $CFG->wwwroot);

            return new \moodle_url(str_replace($host, '', $favicon));
        }

        return parent::favicon();
    }
}
