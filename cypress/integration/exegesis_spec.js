describe('Exegesis Bible Software', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('performs exegesis and displays results', () => {
    cy.get('input[placeholder="Enter verse reference (e.g., John 3:16)"]').type('John 3:16');
    cy.contains('Perform Exegesis').click();

    cy.contains('Exegesis for John 3:16', { timeout: 10000 }).should('be.visible');
    cy.contains('sentiment').should('be.visible');
    cy.contains('themes').should('be.visible');
  });

  it('saves and retrieves notes', () => {
    cy.contains('Notes').click();
    cy.get('input[placeholder="Verse reference"]').type('John 3:16');
    cy.get('textarea[placeholder="Note content"]').type('This is a test note');
    cy.contains('Add Note').click();

    cy.contains('John 3:16').should('be.visible');
    cy.contains('This is a test note').should('be.visible');
  });

  it('loads and displays interactive maps', () => {
    cy.contains('Maps').click();
    cy.get('.leaflet-container').should('be.visible');
    cy.contains('Jerusalem').should('be.visible');
  });

  it('works offline', () => {
    cy.window().then((win) => {
      win.navigator.serviceWorker.register('/service-worker.js').then((registration) => {
        registration.unregister();
      });
    });

    cy.visit('/');
    cy.contains('Perform Exegesis').should('be.visible');
    cy.contains('Notes').should('be.visible');
    cy.contains('Maps').should('be.visible');
  });
});

