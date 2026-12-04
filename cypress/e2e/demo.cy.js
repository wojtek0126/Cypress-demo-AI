describe('Recruiter Cypress recording', () => {
  it('opens a playable recording without starting a live test run', () => {
    cy.visit('/');
    cy.get('[data-cy=watch-demo]')
      .should('have.attr', 'target', '_blank')
      .invoke('removeAttr', 'target')
      .click();
    cy.location('pathname').should('include', 'demo.html');
    cy.contains('Playing it does not trigger CI');
    cy.get('video').should(($video) => {
      expect($video[0].readyState).to.be.at.least(1);
      expect($video[0].duration).to.be.greaterThan(0);
    }).then(($video) => {
      $video[0].muted = true;
      return $video[0].play();
    });
    cy.get('video').should(($video) => {
      expect($video[0].currentTime).to.be.greaterThan(0);
    }).then(($video) => $video[0].pause());
    cy.contains('Back to login').click();
    cy.get('[data-cy=email]').should('be.visible');
  });
});
