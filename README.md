# 🌟 Painel Base | Layout Universal
## Onde a Usabilidade Começa

Olá! Este projeto é a base que eu construí para nunca mais começar um painel administrativo do zero. Eu dediquei um tempo para garantir que este layout seja **bonito, agradável, e, acima de tudo, simples** de usar e de adaptar.

Eu acredito que um painel de controle deve ser uma ferramenta, não um obstáculo. Por isso, a reatividade e a experiência do usuário, seja no desktop ou no celular (sim, ele é totalmente responsivo!), foram prioridades absolutas.

---

### 🧠 A Minha Escolha de Tecnologia

Eu escolhi as ferramentas mais modernas e robustas para garantir performance e facilidade na manutenção:

| Ferramenta | O Que Ela Faz por Mim |
| :--- | :--- |
| **Nuxt 3** | A fundação do projeto. Ele me dá *server-side rendering* e organização para escalar sem esforço. |
| **Vue 3** (Composition API) | Meu framework principal. Me permite escrever um código limpo e reativo. |
| **Vuetify 3** | O responsável pelo design. Garante que o layout seja elegante e com componentes prontos. |
| **Pinia** | Minha escolha para gerenciamento de estado. Leve e intuitivo para lidar com dados globais. |
| **SASS** | Para eu poder organizar meus estilos com variáveis e aninhamento, tornando o CSS mais limpo. |

### ✨ Implementações e Toques Pessoais

Eu inseri algumas bibliotecas essenciais que considero obrigatórias em qualquer projeto:

* **Swiper:** Para eu usar em carrosséis ou slides de forma eficiente.
* **Notificações:** Um sistema nativo de avisos para eu não perder nada importante.
* **Máscaras e Validação:** Garantindo que os dados de entrada estejam sempre no formato correto antes de ir para o backend.

---

### 🏗️ Como Eu Organizei Este Projeto

Eu pensei na modularidade desde o início para que o código fosse fácil de navegar.

* **`layouts/default.vue`:** Minha estrutura principal de layout, com o Slot e as definições do `v-app`.
* **`components/layout/`:** Onde eu separei o `DashboardNavigation` e o `DashboardTop` para manter o layout super enxuto.
* **`stores/`:** Minha área de Pinia para o estado de usuário e configurações globais.

### 🚀 Para Começar

Se você quer rodar este projeto pela primeira vez:

1.  **Instale as dependências:**
    ```bash
    npm install
    ```
2.  **Inicie o projeto em modo dev:**
    ```bash
    npm run dev
    ```

---

### 🎯 Minha Próxima Fase (Opcional para Você)

Esta é a base, e eu a considero sólida o suficiente para qualquer propósito.

Eu já tenho em mente diversas implementações pessoais que farei neste projeto (como autenticação customizada e módulos específicos de gerenciamento), mas eu decidi não incluí-las aqui.

Este repositório foi feito para ser a tela em branco **ideal** para qualquer desenvolvedor, e cada um deve se sentir livre para adicionar suas próprias funcionalidades e regras de negócio a partir daqui.

Espero que essa base seja tão útil para você quanto está sendo para mim!