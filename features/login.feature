@login
Feature: Sauce Labs Mobile App Login

  Scenario: Successful login with valid username and password
    Given I am on the Sauce Labs login screen
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the Products screen

  Scenario: Unsuccessful login with empty username
    Given I am on the Sauce Labs login screen
    When I login with empty username
    Then I should see the error message "Username is required"

  Scenario: Unsuccessful login with empty Password
    Given I am on the Sauce Labs login screen
    When I login with empty password
    Then I should see the error message "Password is required"
