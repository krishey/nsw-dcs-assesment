Feature: Walks Near Me - NSW Government Website
  As a visitor to nsw.gov.au
  I want to search for locations and apply filters on the Walks Near Me map
  So that I can find open spaces, public facilities, points of interest and events near my location

  Background:
    Given I open the "Walks Near Me" map page

  @search
  Scenario: Verify search results and category pins are visible
    When I search for location "Haymarket"

  @filter
  Scenario: Apply 'Open Space' filter and verify only green pins are displayed
    Given I have searched for "Haymarket"
    When I select only the "Open Space" checkbox
    And I click on "Apply Filters"

  @distance
  Scenario: Verify the distance displayed for Tumbalong Park pin
    Given I have searched for "Haymarket"
