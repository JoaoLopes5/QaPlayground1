🚀 QA Playground - Automação de Testes

Projeto de automação de testes end-to-end (E2E) utilizando Cypress, aplicado sobre desafios do QA Playground para prática de cenários reais de automação.

📌 Sobre o projeto

Este repositório contém testes automatizados desenvolvidos para validar diferentes cenários de interface presentes no QA Playground.

O QA Playground é uma plataforma com diversos mini desafios focados em automação de testes, como manipulação de elementos dinâmicos, iframes, pop-ups e interações complexas

🎯 Objetivo
✔️ Praticar automação de testes em cenários reais
✔️ Trabalhar com elementos dinâmicos e complexos
✔️ Melhorar habilidades com Cypress
✔️ Aplicar boas práticas de QA
🧰 Tecnologias utilizadas
Cypress
JavaScript
Node.js
📂 Estrutura do projeto

cypress/
├── e2e/ → Testes automatizados
├── fixtures/ → Massa de dados
├── support/ → Comandos customizados
cypress.config.js → Configuração do Cypress
package.json → Dependências

🧪 Cenários testados

Este projeto cobre diferentes tipos de desafios, como:

🧩 Elementos dinâmicos (tabelas e listas)
🪟 Pop-ups e novas abas
🧱 Iframes e Shadow DOM
🎯 Interações com mouse (hover, drag and drop)
📁 Upload e download de arquivos
🔄 Redirecionamentos
⚙️ Pré-requisitos

Antes de iniciar, você precisa ter instalado:

Node.js
npm ou yarn
Git
🚀 Como executar o projeto
1. Clone o repositório

git clone https://github.com/JoaoLopes5/QaPlayground1.git

2. Acesse a pasta

cd QaPlayground1

3. Instale as dependências

npm install

4. Execute os testes

Modo interativo:
npx cypress open

Modo headless:
npx cypress run

📊 Boas práticas aplicadas
Testes organizados por cenário
Uso de comandos customizados
Separação de dados com fixtures
Escrita clara e legível
Independência entre testes
📈 Possíveis melhorias
Integração com CI/CD (GitHub Actions)
Geração de relatórios (Allure / Mochawesome)
Testes cross-browser
Pipeline automatizado
🎯 Objetivo profissional

Este projeto foi desenvolvido com foco em:

Automação de testes UI
Testes end-to-end com Cypress
Resolução de desafios reais de QA
Evolução contínua em qualidade de software
👨‍💻 Autor

João Lopes
GitHub: https://github.com/JoaoLopes5

📄 Licença

Este projeto está sob a licença MIT.
