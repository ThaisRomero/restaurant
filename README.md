
# 🍽️ Encanto Gastronomia

Aplicação web de um restaurante fictício, desenvolvida
com React, que simula uma experiência completa de
navegação, delivery e gerenciamento da área do cliente.

O projeto foi desenvolvido para fins de aprendizado e
portfólio profissional, com foco na construção de
interfaces responsivas, componentização, gerenciamento
de estados e implementação de regras de negócio no front-end.

## 🌐 Demonstração online

[Acesse o Encanto Gastronomia](https://encanto-gastronomia.vercel.app/)

A aplicação está hospedada na Vercel e pode ser
acessada diretamente pelo navegador, sem necessidade
de instalação.

## 📋 Funcionalidades

### Site institucional

- Página inicial.
- Apresentação do restaurante.
- Apresentação dos chefs.
- Cardápio organizado por categorias.
- Layout responsivo.
- Navegação entre páginas.

### Delivery

- Catálogo de produtos por categoria.
- Carrinho de compras funcional.
- Controle de quantidade dos produtos.
- Cálculo automático de valores.
- Remoção de produtos.
- Persistência do carrinho no localStorage.
- Atualização dinâmica do contador de itens.

### Checkout e pagamento

- Entrega em domicílio ou retirada no restaurante.
- Preenchimento e validação de dados.
- Cálculo da taxa de entrega.
- Aproveitamento do endereço cadastrado no perfil.
- Simulação de pagamentos via Pix, cartão de crédito,
  cartão de débito e dinheiro.
- Simulação de pagamentos aprovados e recusados.
- Confirmação do pedido.
- Acompanhamento dinâmico das etapas do pedido.

### Área do cliente

- Login demonstrativo.
- Cadastro com validação de formulário.
- Controle de sessão simulada.
- Dashboard com indicadores dinâmicos.
- Histórico de pedidos.
- Filtros de pedidos.
- Funcionalidade de repetir pedidos.
- Gerenciamento de pratos favoritos.
- Cadastro, edição e cancelamento de reservas.
- Controle simulado de disponibilidade de reservas.
- Visualização e edição do perfil.
- Logout.


## 📸 Interface da aplicação

### Página inicial

![Página inicial](docs/screenshots/home.png)

### Cardápio

![Cardápio](docs/screenshots/cardapio.png)

### Delivery

![Delivery](docs/screenshots/delivery.png)

### Carrinho de compras

![Carrinho](docs/screenshots/carrinho.png)

### Checkout

![Checkout](docs/screenshots/checkout.png)

### Confirmação de pagamento

![Pagamento](docs/screenshots/pagamento.png)

### Acompanhamento do pedido

![Acompanhamento](docs/screenshots/acompanhamento.png)

### Dashboard do cliente

![Dashboard](docs/screenshots/dashboard.png)

### Gerenciamento de reservas

![Reservas](docs/screenshots/reservas.png)

### Responsividade mobile

<img src="docs/screenshots/mobile.png" width="300" alt="Versão mobile da aplicação">


## 🚀 Tecnologias utilizadas

- React
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Ant Design
- Ant Design Icons
- Node.js
- npm
- Git
- GitHub

## 🧠 Conceitos aplicados

Durante o desenvolvimento do projeto, foram aplicados
conceitos como:

- Componentização e reutilização de código.
- React Hooks.
- Gerenciamento de estados.
- Comunicação entre componentes por props.
- Renderização condicional.
- Manipulação de eventos.
- Navegação e gerenciamento de rotas.
- Validação de formulários.
- Manipulação de arrays e objetos.
- Persistência de dados com localStorage e sessionStorage.
- Separação de responsabilidades.
- Centralização de funções reutilizáveis.
- Tratamento de erros.
- Responsividade.
- Acessibilidade.
- Controle de versionamento com Git.

## 📁 Estrutura do projeto

```text
restaurante/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AreaCliente/
│   │   ├── Cardapio/
│   │   ├── Casa/
│   │   ├── Delivery/
│   │   ├── FavoriteButton/
│   │   ├── Footer/
│   │   ├── Home/
│   │   ├── NavBar/
│   │   └── OsChefs/
│   ├── mocks/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Instalação e execução

### Pré-requisitos

- Node.js
- npm
- Git

### Instalar as dependências

```bash
npm install
```

### Executar em ambiente de desenvolvimento

```bash
npm start
```

A aplicação estará disponível, por padrão, em:

http://localhost:3000

### Executar a análise de código

```bash
npx eslint src --ext .js,.jsx
```

### Gerar a build de produção

```bash
npm run build
```

## 🔐 Acesso demonstrativo

Para explorar a área do cliente, utilize:

| Campo | Credencial |
| --- | --- |
| Usuário | demo |
| Senha | encanto123 |

Também é possível acessar diretamente pelo botão de
demonstração disponível na tela de login.

## ⚠️ Sobre o ambiente demonstrativo

O Encanto Gastronomia é um projeto fictício desenvolvido
exclusivamente para fins educacionais e de portfólio.

A aplicação não possui integração com serviços reais
de pagamento, autenticação ou entrega.

Os dados são armazenados localmente no navegador,
utilizando localStorage e sessionStorage.

Nenhuma cobrança ou entrega real é realizada.
Não utilize informações pessoais ou bancárias reais.

## 🔮 Melhorias futuras

- Desenvolvimento de uma API REST.
- Integração com banco de dados.
- Implementação de autenticação real.
- Gerenciamento de usuários no back-end.
- Implementação de testes automatizados.
- Migração para Vite.
- Modernização das dependências.
- Integração com serviços de pagamento em ambiente sandbox.

## 👩‍💻 Desenvolvido por

**Thaís Assis Romero**

Desenvolvido como parte do meu processo de aprendizado
em desenvolvimento de software, aplicando conhecimentos
de desenvolvimento web e boas práticas de programação.

- [LinkedIn](https://www.linkedin.com/in/thais-romero)
- [Portfólio](https://interactive-portifolio.vercel.app/)

---

Projeto desenvolvido para fins educacionais e
demonstração de conhecimentos em desenvolvimento web.
