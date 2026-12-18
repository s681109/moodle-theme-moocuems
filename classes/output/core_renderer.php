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
    /** Apply theme-only presentation settings to the catalogue embedded on the home page. */
    public function render_from_template($templatename, $context) {
        if (in_array($templatename, ['local_catalogo_publico/details', 'local_catalogoselecao/details'], true)
                && is_array($context)) {
            $context['backurl'] = $templatename === 'local_catalogoselecao/details'
                ? (new \moodle_url('/local/catalogoselecao/index.php'))->out(false)
                : \theme_moocuems\local\navigation::catalog_url();
            $icons = ['duration' => 'fa-clock-o', 'level' => 'fa-signal', 'audience' => 'fa-users',
                'certificate' => 'fa-certificate', 'tutor' => 'fa-user'];
            foreach ($context['metadata'] as &$metadata) {
                $metadata['themeicon'] = $icons[$metadata['key']] ?? '';
            }
            unset($metadata);
        }
        if ($templatename === 'theme_boost/drawers' && is_array($context)) {
            if (isset($context['primarymoremenu']['nodearray'])) {
                $context['primarymoremenu']['nodearray'] = \theme_moocuems\local\navigation::visible_custom_items(
                    $context['primarymoremenu']['nodearray']);
            }
            if (isset($context['mobileprimarynav'])) {
                $context['mobileprimarynav'] = \theme_moocuems\local\navigation::visible_custom_items(
                    $context['mobileprimarynav']);
            }
        }
        if ($templatename === 'local_catalogo_publico/showcase'
                && is_array($context) && !empty($context['embedded'])) {
            $context['title'] = \theme_moocuems\local\editorial::text('catalogtitle', $context['title']);
            $context['themehidetitle'] = !\theme_moocuems\local\editorial::enabled('showcatalogtitle');
        }
        return parent::render_from_template($templatename, $context);
    }

    /** Render institutional footer without replacing Moodle's standard footer. */
    public function moocuems_footer(): string {
        if (!\theme_moocuems\local\editorial::enabled('showfooter')) {
            return '';
        }
        return $this->render_from_template('theme_moocuems/institutional_footer',
            \theme_moocuems\local\footer::context($this));
    }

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
