<?php
// This file is part of Moodle - http://moodle.org/

require_once(__DIR__ . '/../../../../lib/behat/behat_base.php');

use Behat\Mink\Exception\ExpectationException;

/** Behat steps for theme_moocuems. */
class behat_theme_moocuems extends behat_base {
    /**
     * Confirm Moodle has initialised the native moremenu rather than leaving it transparent.
     *
     * @Then /^the native primary navigation is initialised$/
     */
    public function native_primary_navigation_is_initialised(): void {
        $navigation = $this->find('css', '.primary-navigation .moremenu.navigation');
        $classes = explode(' ', (string)$navigation->getAttribute('class'));
        if (!in_array('observed', $classes, true)) {
            throw new ExpectationException('The native primary navigation was not initialised.', $this->getSession());
        }
    }
}
