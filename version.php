<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.

/**
 * Version details for theme_moocuems.
 *
 * @package   theme_moocuems
 * @copyright 2026 UEMS
 * @license   http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$plugin->component = 'theme_moocuems';
$plugin->version = 2026121103;
$plugin->release = '0.1.11';
$plugin->maturity = MATURITY_ALPHA;
$plugin->requires = 2024100700;
$plugin->dependencies = [
    'theme_boost' => 2024100700,
];
