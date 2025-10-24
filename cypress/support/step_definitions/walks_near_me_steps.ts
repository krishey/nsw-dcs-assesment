import { Given, When, Then, DataTable } from "@badeball/cypress-cucumber-preprocessor";

Given('I open the "Walks Near Me" map page', () => {
  cy.visit('https://www.nsw.gov.au/visiting-and-exploring-nsw/walks-near-me/map');
  cy.get('input[name="location"]').should('be.visible');
});

When('I search for location {string}', (location: string) => {
  cy.get('input[name="location"]').type(location);
  cy.get('.autocomplete-suggestions, .pac-item, [role="listbox"]', { timeout: 10000 })
  .should('be.visible');
  cy.contains(location).click();
  cy.contains('button', 'Search').click();
});

When('I select only the {string} checkbox', (filterName: string) => {
  cy.get('input[type="checkbox"]').uncheck({ force: true });
  cy.contains(filterName).prev('input[type="checkbox"]').check({ force: true });
});

When('I click on "Apply Filters"', () => {
  cy.contains('button', 'Apply Filters').click();
});


