<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

namespace theme_moocuems\local;

defined('MOODLE_INTERNAL') || die();

/**
 * Tests the public navigation seam of theme_moocuems.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers \theme_moocuems\local\navigation
 */
final class navigation_test extends \advanced_testcase {
    /**
     * A visitor can reach the reusable catalog from the theme navigation.
     */
    public function test_visitor_navigation_links_to_the_reusable_catalog(): void {
        global $CFG;

        $this->resetAfterTest();

        $items = navigation::items(false);

        $this->assertSame([
            ['label' => get_string('catalog', 'theme_moocuems'), 'url' => $CFG->wwwroot . '/local/catalogo_publico/index.php'],
        ], $items);
    }

    /**
     * An authenticated user also receives the native My courses destination.
     */
    public function test_authenticated_navigation_includes_my_courses(): void {
        global $CFG;

        $this->resetAfterTest();

        $items = navigation::items(true);

        $this->assertSame(get_string('mycourses', 'theme_moocuems'), $items[1]['label']);
        $this->assertSame($CFG->wwwroot . '/my/courses.php', $items[1]['url']);
    }

    /**
     * A fully configured custom item is added without replacing core theme links.
     */
    public function test_configured_custom_navigation_item_is_included(): void {
        $this->resetAfterTest();
        global $CFG;
        $CFG->custommenuitems = "Accessibility|https://www.uems.br/acessibilidade\n-Child|https://www.uems.br/";
        $output = $this->createMock(\renderer_base::class);
        $items = navigation::custom_items($output);
        $this->assertSame('Accessibility', $items[0]['text']);
        $this->assertSame('Child', $items[0]['children'][0]['text']);
    }

    /**
     * The site administration link is available only to a user with site configuration rights.
     */
    public function test_site_administration_link_requires_site_configuration_capability(): void {
        global $CFG;

        $this->resetAfterTest();
        $this->setAdminUser();

        $items = navigation::items(true);

        $this->assertSame(
            ['label' => get_string('siteadministration', 'theme_moocuems'), 'url' => $CFG->wwwroot . '/admin/search.php'],
            $items[1]
        );
    }
}
