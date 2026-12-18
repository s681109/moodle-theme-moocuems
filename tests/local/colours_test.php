<?php
// This file is part of Moodle - http://moodle.org/

namespace theme_moocuems\local;

defined('MOODLE_INTERNAL') || die();

global $CFG;
require_once($CFG->dirroot . '/theme/moocuems/lib.php');

/**
 * Tests theme colour settings compiled into the SCSS preamble.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class colours_test extends \advanced_testcase {
    /** The configured brand values are exposed as safe SCSS variables. */
    public function test_configured_colours_are_added_to_pre_scss(): void {
        $theme = (object)[
            'settings' => (object)[
                'brandcolor' => '#2356a8',
                'linkcolor' => '#173a72',
                'buttonbrandcolor' => '#b25c00',
                'bootstrapcolorsuccess' => '#22863a',
                'bootstrapcolorinfo' => '#087ea4',
                'bootstrapcolorwarning' => '#b7791f',
                'bootstrapcolordanger' => '#b42318',
                'navlogomaxwidth' => '140px',
                'heroeyebrowfontsize' => '1.25rem',
            ],
        ];

        $scss = \theme_moocuems_get_pre_scss($theme);

        $this->assertStringContainsString('$primary: #2356a8;', $scss);
        $this->assertStringContainsString('$link-color: #173a72;', $scss);
        $this->assertStringContainsString('$moocuems-button-color: #b25c00;', $scss);
        $this->assertStringContainsString('$success: #22863a;', $scss);
        $this->assertStringContainsString('$info: #087ea4;', $scss);
        $this->assertStringContainsString('$warning: #b7791f;', $scss);
        $this->assertStringContainsString('$danger: #b42318;', $scss);
        $this->assertStringContainsString('$moocuems-nav-logo-max-width: 140px;', $scss);
        $this->assertStringContainsString('$moocuems-hero-eyebrow-font-size: 1.25rem;', $scss);
    }

    /** Invalid values cannot be inserted into the generated SCSS. */
    public function test_invalid_colour_and_length_values_use_safe_defaults(): void {
        $theme = (object)[
            'settings' => (object)[
                'brandcolor' => 'invalid; color: red',
                'linkcolor' => '',
                'buttonbrandcolor' => 'red',
                'navlogomaxwidth' => 'expression(alert(1))',
                'heroeyebrowfontsize' => 'invalid',
            ],
        ];

        $scss = \theme_moocuems_get_pre_scss($theme);

        $this->assertStringContainsString('$primary: #007e6a;', $scss);
        $this->assertStringContainsString('$link-color: #005648;', $scss);
        $this->assertStringContainsString('$moocuems-button-color: #007e6a;', $scss);
        $this->assertStringContainsString('$moocuems-nav-logo-max-width: 20rem;', $scss);
        $this->assertStringContainsString('$moocuems-hero-eyebrow-font-size: 0.8rem;', $scss);
        $this->assertStringNotContainsString('expression(', $scss);
    }
}
