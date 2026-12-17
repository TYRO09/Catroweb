@web @project_page
Feature: As a user I want to steal another user's project

  Background:
    Given there are users:
      | id | name  |
      | 1  | Alice |
      | 2  | Bob   |
    And there are projects:
      | id | name      | owned by |
      | 1  | Cool Game | Alice    |
    And I start a new session

  Scenario: Steal button is not shown to guests
    Given I am on "/app/project/1"
    And I wait for the page to be loaded
    Then the element "#btn-steal-project" should not exist
    And the element "#btn-steal-project-small" should not exist

  Scenario: Steal button is not shown on my own project
    Given I log in as "Alice"
    And I am on "/app/project/1"
    And I wait for the page to be loaded
    Then the element "#btn-steal-project" should not exist
    And the element "#btn-steal-project-small" should not exist

  Scenario: Steal button is shown on another user's project
    Given I log in as "Bob"
    And I am on "/app/project/1"
    And I wait for the page to be loaded
    Then one of the elements "#btn-steal-project" or "#btn-steal-project-small" should be visible

  Scenario: Stealing a project changes its owner
    Given I log in as "Bob"
    And I am on "/app/project/1"
    And I wait for the page to be loaded
    And I wait for the element "#project-owner-username-text" to contain "Alice"
    When I click "#btn-steal-project"
    And I wait for the element ".swal2-confirm" to be visible
    And I click ".swal2-confirm"
    And I wait for AJAX to finish
    And I wait for the element "#project-owner-username-text" to contain "Bob"
    Then the element "#btn-steal-project" should not exist
    And the element "#btn-steal-project-small" should not exist
