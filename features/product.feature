@ProductDetail
Feature: Product's Detail
  As a logged-in user
  I want to view a product's detail page
  So that I can see complete information about the product

  Background:
    Given the user is already logged in to the Saucedemo website

  @TC0002 @Positive @Critical
  Scenario: User can view product's detail
    When the user clicks on one of the product
    Then the user should be redirected to the product detail page
    And the product details should be displayed
