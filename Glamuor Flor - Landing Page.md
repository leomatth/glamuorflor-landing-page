# Glamuor Flor - Landing Page

##  Sobre o Projeto

Este repositório contém o código-fonte de uma **Landing Page** moderna e responsiva desenvolvida para o salão de beleza **Glamuor Flor**. O objetivo principal da página é apresentar os serviços, destacar promoções e facilitar o agendamento de horários diretamente via WhatsApp.

O projeto foi construído com foco em uma experiência de usuário fluida e visualmente atraente, utilizando tecnologias web padrão (HTML, CSS e JavaScript) para garantir alta compatibilidade e desempenho.

##  Funcionalidades Principais

*   **Design Responsivo:** Layout adaptável para visualização perfeita em dispositivos móveis e desktops.
*   **Navegação Intuitiva:** Menu de navegação fixo com rolagem suave (smooth scroll) para as seções principais: `Sobre`, `Promoções` e `Contato`.
*   **Destaque de Promoções:** Cards de promoção visualmente agradáveis, exibindo o serviço, preço e uma imagem de destaque.
*   **Agendamento Direto via WhatsApp:** Integração com a API do WhatsApp para que os clientes possam agendar serviços específicos com mensagens pré-preenchidas.
*   **Animações de Scroll:** Efeitos visuais ativados por rolagem para tornar a interação com a página mais dinâmica.

##  Tecnologias Utilizadas

O projeto é uma aplicação *front-end* pura, utilizando as seguintes tecnologias:

| Tecnologia | Descrição |
| :--- | :--- |
| **HTML5** | Estrutura semântica da página. |
| **CSS3** | Estilização completa, incluindo responsividade e efeitos visuais. |
| **JavaScript (Vanilla JS)** | Lógica de agendamento via WhatsApp e animações de scroll. |

##  Estrutura de Arquivos

A organização do projeto segue uma estrutura clara e modular:

```
glamuorflor-landing-page/
├── assets/
│   ├── cabeleireira.jpg
│   ├── promocao/
│   └── social-media/
├── script/
│   └── main.js
├── styles/
│   └── style.css
└── index.html
```

*   `index.html`: Arquivo principal que contém todo o conteúdo da Landing Page.
*   `styles/style.css`: Folha de estilos principal, responsável pelo design e responsividade.
*   `script/main.js`: Contém as funções JavaScript para a navegação, animações e a lógica de agendamento (`abrirWhatsApp` e `abrirWhatsAppServico`).
*   `assets/`: Diretório para armazenar todas as mídias, como imagens de fundo, ícones de promoção e ícones de redes sociais.

## 🚀 Como Executar Localmente

Para visualizar a Landing Page em seu ambiente local, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/leomatth/glamuorflor-landing-page.git
    ```
2.  **Navegue até o diretório do projeto:**
    ```bash
    cd glamuorflor-landing-page
    ```
3.  **Abra o arquivo `index.html`:**
    Simplesmente abra o arquivo `index.html` em seu navegador de preferência (Chrome, Firefox, etc.).

A página será carregada e você poderá interagir com todas as funcionalidades.

##  Integração com WhatsApp

O agendamento é facilitado através de botões que disparam a função `abrirWhatsAppServico(servico)` no `script/main.js`. Esta função abre uma nova janela do WhatsApp com uma mensagem personalizada, incluindo o serviço de interesse, como:

*   "Olá! Tenho interesse no serviço: Corte Feminino. Gostaria de mais informações e de agendar um horário."
*   **Nota:** O número de telefone no script (`'551199999999'`) deve ser substituído pelo número real do salão para que a funcionalidade de agendamento funcione corretamente.

## 📝 Licença

Este projeto está sob a licença [Adicionar Licença Aqui, se aplicável].

---
*Desenvolvido por [leomatth](https://github.com/leomatth)*
