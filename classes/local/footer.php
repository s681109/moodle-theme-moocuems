<?php
// This file is part of Moodle - http://moodle.org/

namespace theme_moocuems\local;

defined('MOODLE_INTERNAL') || die();

/** Theme-owned, administrator-configured institutional footer. */
final class footer {
    /** Build safe footer template data without changing Moodle's standard footer. */
    public static function context(\renderer_base $output): array {
        $logo = editorial::file_url('footerlogo');
        $columns = [];
        for ($column = 1; $column <= 3; $column++) {
            if (!editorial::enabled('showfootercolumn' . $column)) {
                continue;
            }
            $links = [];
            for ($position = 1; $position <= 10; $position++) {
                $name = 'footer' . $column . 'link' . $position;
                $label = editorial::text($name . 'label');
                $url = editorial::text($name . 'url');
                if ($label === '' || !preg_match('~^(?:https?://[^\s]+|/(?!/)[^\s]*|\#[^\s]*)$~i', $url)) {
                    continue;
                }
                $links[] = ['label' => $label, 'url' => $url];
            }
            $columns[] = [
                'title' => editorial::text('footercolumn' . $column . 'title',
                    get_string('footercolumndefault' . $column, 'theme_moocuems')),
                'links' => $links,
            ];
        }
        $copyrighttext = editorial::text('footercopyrighttext',
            get_string('footercopyrightdefault', 'theme_moocuems'));
        $copyrighttext = str_replace('{year}', date('Y'), $copyrighttext);
        $copyrightlinklabel = editorial::text('footercopyrightlinklabel');
        $copyrightlinkurl = editorial::text('footercopyrightlinkurl');
        $hascopyrightlink = $copyrightlinklabel !== '' && preg_match('~^https?://[^\s]+$~i', $copyrightlinkurl);
        return [
            'showlogo' => editorial::enabled('showfooterlogo'),
            'logo' => $logo ?: $output->image_url('logo-uems-uemsvirtual-govms', 'theme_moocuems')->out(false),
            'fallbacklogo' => !$logo,
            'logoalt' => editorial::text('footerlogoalt', get_string('footerlogodefaultalt', 'theme_moocuems')),
            'showbacktotop' => editorial::enabled('showfooterbacktotop'),
            'backtotoptext' => editorial::text('footerbacktotoptext', get_string('footerbacktotopdefault', 'theme_moocuems')),
            'columns' => $columns,
            'showcopyright' => (bool)get_config('theme_moocuems', 'showfootercopyright'),
            'copyrighttext' => $copyrighttext,
            'hascopyrightlink' => $hascopyrightlink,
            'copyrightlinklabel' => $copyrightlinklabel,
            'copyrightlinkurl' => $copyrightlinkurl,
            'showpoweredbymoodle' => (bool)get_config('theme_moocuems', 'showfooterpoweredbymoodle'),
        ];
    }
}
