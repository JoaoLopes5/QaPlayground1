describe('Deve criar testes automatizados', () => {
    // Código para continuar o teste mesmo com a falha
    Cypress.on('uncaught:exception', (err, runnable) => {
    return false
})
  beforeEach(() => {
  cy.visit('https://playground-for-qa.vercel.app/playground')
});
  it('Elementos Básicos', () => {
    // Eventos de clique
    cy.get('[data-testid="click-button"]').click()
    cy.get('[data-testid="double-click-button"]').dblclick()

    // Campo de texto
    cy.get('[data-testid="text-input"]').type('Olá mundo')

    // Controles
    cy.get('[data-testid="toggle-switch"]').click()
    cy.get('[data-testid="range-input"]').invoke('val', 70)
  .trigger('input')
  .trigger('change')

    // Validação de valor do switch
  cy.get('[data-testid="range-input"]')
  .should('have.value', '70')

    // Seleção
    cy.get('.space-y-4 > .z-30 > .relative > [data-testid="select-input"]').click()
    cy.contains('Cypress').click()
  })
  it('Formulários Simples', () => {
    // Marcação de checkbox para poder escrever os dados através do cypress
    cy.get('[data-testid="checkbox-terms"]').click()

    // Escrita dos dados
    cy.get('[data-testid="input-name"]').type('João Pedro')
    cy.get('[data-testid="input-email"]').type('sm.fisher18@gmail.com')
    cy.get('[data-testid="input-password"]').type('testador123')
    cy.get('[data-testid="input-confirm-password"]').type('testador123')

    // Marcação e confirmação
    cy.get('[data-testid="checkbox-terms"]').click()
    cy.get('[data-testid="submit-button"]').click()

    // Validação da mensagem de sucesso
    cy.get('[data-testid="success-message"]').should('contain', 'Formulário enviado com sucesso!')

    // Botão de limpar os dados escritos
    cy.get('[data-testid="clear-button"]').click()
    
});
  it('Navegação e links', () => {
    // Vai para página sobre
    cy.get('[data-testid="link-about"]').click()
    cy.contains('[data-testid="current-page"]', 'Sobre')

    // Vai para página contato 
    cy.get('[data-testid="link-contact"]').click()
    cy.contains('[data-testid="current-page"]', 'Contato')

    // Vai para página produtos
    cy.get('[data-testid="link-products"]').click()
    cy.contains('[data-testid="current-page"]', 'Produtos')

    // Confirma que o abre uma página externa
    cy.get('[data-testid="link-external"]')
    .should('have.attr', 'href', 'https://github.com/qamichaelmaia')
    .and('have.attr', 'target', '_blank')
});

  it('Alerta e modais', () => {
    // Validar o alert
    cy.on('window:alert', (text) => {
      expect(text).to.equal('Este é um alerta simples!')
  })
    cy.get('[data-testid="button-alert"]').click()

    // Validar o botão confirmar
    cy.on('window:confirm', (text) => {
    expect(text).to.equal('Você confirma esta ação?')
  })

    cy.get('[data-testid="button-alert"]').click()

    cy.get('[data-testid="button-confirm"]').click()
    cy.contains('[data-testid="toast-message"]', 'Confirmado!')
      .should('be.visible')

    // Validar o prompt
    cy.window().then((win) => {
    cy.stub(win, 'prompt')
      .returns('João')
  })
    cy.get('[data-testid="button-prompt"]').click()
    cy.contains('João').should('be.visible')

    // Validar o modal
    cy.get('[data-testid="button-modal"]').click()
    cy.get('[data-testid="custom-modal"] > .relative').should('exist')
});

  it.only('Checkboxes & Radios', () => {
    // Seleção múltipla
     cy.get('[data-testid="checkbox-select-all"]').click()
     cy.get('[data-testid="checkbox-select-all"]').should('be.checked')
     cy.get('[data-testid="checkbox-option1"]').should('be.checked')
     cy.get('[data-testid="checkbox-option2"]').should('be.checked')
     cy.get('[data-testid="checkbox-option3"]').should('be.checked')


    // Seleção única
    cy.get('[data-testid="radio-radio1"]').click()
    cy.get('[data-testid="radio-output"]').should('contain', '1')
    cy.get('[data-testid="radio-radio2"]').click()
    cy.get('[data-testid="radio-output"]').should('contain', '2')
    cy.get('[data-testid="radio-radio3"]').click()
    cy.get('[data-testid="radio-output"]').should('contain', '3')
});
})

