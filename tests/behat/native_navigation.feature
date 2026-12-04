@theme_moocuems @javascript
Feature: Native navigation on internal pages
  In order to navigate from public internal pages
  As a visitor
  I need the Moodle primary navigation to initialise visibly.

  Scenario: The catalogue page initialises the native primary navigation
    Given I visit "/local/catalogo_publico/index.php"
    Then the native primary navigation is initialised
