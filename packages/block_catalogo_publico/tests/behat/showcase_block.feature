@block_catalogo_publico @javascript
Feature: Public catalogue showcase block
  In order to feature the course catalogue on the site homepage
  As an administrator
  I need to add the showcase block through Moodle editing controls.

  Scenario: Add the showcase block to the site homepage
    Given I log in as "admin"
    And I am on site homepage
    And I turn editing mode on
    When I set the field "Add a block" to "Public course catalogue showcase"
    And I hover "Add" "button"
    And I press "Add"
    Then I should see "Course catalog"
