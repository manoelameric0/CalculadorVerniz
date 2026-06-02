# 🦜 Calculadora Verniz

> Uma aplicação web progressiva (PWA) de alta precisão projetada para otimizar o cálculo de áreas e insumos (Verniz e Catalisador), reduzindo o desperdício de material em projetos de comunicação visual e acabamentos físicos.

---

## 📱 Demonstração Visual

| Tela Principal (Inserção) | Painel de Configurações | Tela de Resultados | Histórico de Sessão |
| :---: | :---: | :---: | :---: |
| <img src="CalculadoraVerniz.Frontend/readmePrints/home.jpg" width="180" alt="Tela Principal"/> | <img src="CalculadoraVerniz.Frontend/readmePrints/config.jpg" width="180" alt="Painel de Configurações"/> | <img src="CalculadoraVerniz.Frontend/readmePrints/result.jpg" width="180" alt="Resultados"/> | <img src="CalculadoraVerniz.Frontend/readmePrints/history.jpg" width="180" alt="Histórico"/> |

---

## 🎯 Problema Real vs. Solução

* **O Problema:** Em fluxos de trabalho com acabamentos físicos ou impressões em grandes formatos, o cálculo manual de áreas combinadas de múltiplas peças frequentemente gera erros de proporção. Isso resulta no desperdício de verniz de alto custo ou na interrupção do trabalho por falta de mistura química (Verniz + Catalisador).
* **A Solução:** Esta calculadora centraliza a inserção de múltiplas medidas simultâneas, processa o somatório da área útil e converte automaticamente a demanda química exata de mililitros (`ML`) para litros (`L`) conforme o volume cresce.

---

## ✨ Funcionalidades Principais

* **Injeção Dinâmica de Medidas:** Adicione múltiplos formatos e dimensões de forma modular antes de processar o cálculo final.
* **Gestão de Itens Interativa:** Interface limpa que permite remover itens individuais da lista de trabalho através de seleção (`click`).
* **Abas Dinâmicas de Exibição:** Alternância fluida e reativa entre a lista de inserção atual e os resultados.
* **Histórico de Sessão Cronológico:** Rastro completo de todos os cálculos executados na mesma aba do navegador durante a sessão de trabalho, carimbados com o horário exato (`🕒 [HH:MM]`).
* **Conversão de Unidade Inteligente:** Formatação automática baseada em escala — áreas menores são convertidas em `cm`, e volumes de insumos acima de 1000ml são exibidos em Litros (`L`).

---

## 🛠️ Engenharia de Software & Tecnologias

A arquitetura do projeto foi pensada para garantir máxima disponibilidade e blindagem de dados no ambiente de produção:

* **JavaScript Vanilla (ES6+):** Manipulação cirúrgica da DOM, controle de concorrência com funções assíncronas (`async/await`) e gerenciamento de estados de interface sem dependências pesadas.
* **CSS3 Customizado:** Design focado no ecossistema mobile com suporte nativo a efeitos modernos de desfoque de layout (`backdrop-filter`) e barras de rolagem elegantes e responsivas.
* **Arquitetura de Fallback Resiliente:** O sistema foi projetado para consumir um serviço backend de cálculo (`Calculo-API`), mas conta com um motor espelho local (`Calculo-Local`). Se houver instabilidade na rede, o app unifica e normaliza os dados de forma transparente para o usuário.
* **Ecossistema PWA (Progressive Web App):** Equipado com `manifest.json` e um ciclo de vida automatizado de **Service Worker** (`verniz-service.js`). 
  * *Estratégia de Cache Inteligente:* Implementa invalidação de cache por controle de versão. Quando uma nova versão é publicada, o app detecta em segundo plano, limpa os registros antigos e força a atualização imediata.

---

## 💻 Como Rodar o Projeto Localmente

Como o projeto utiliza recursos nativos de Service Workers e PWAs, ele exige um ambiente de servidor local para rodar (Service Workers não são ativados abrindo o arquivo `.html` direto no navegador).

1. Clone este repositório:
   ```bash
   git clone [https://github.com/seu-usuario/CalculadorVerniz.git](https://github.com/seu-usuario/CalculadorVerniz.git)
   ```

2. Acesse a pasta do projeto:
    ```bash
    cd CalculadorVerniz
    ```

3. Inicialize um servidor local de sua preferência.
    - Se usar o VS Code, basta clicar em Go Live (extensão Live Server).
    Se preferir via terminal (usando Python):
    ```bash
    python -m http.server 8000
    ```

4. Abra no seu navegador o endereço: http://localhost:8000

---
⚙️ Dica para Desenvolvimento
Durante alterações visuais ou lógicas nos arquivos de estilo e script, abra as ferramentas de desenvolvedor do navegador (F12) -> aba Application -> Service Workers e marque a opção "Update on reload". Isso evita que o cache do Service Worker congele as modificações em ambiente de desenvolvimento local.