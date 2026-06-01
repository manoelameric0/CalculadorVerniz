import { VernizService } from "./calculators/verniz-service.js";

// ==========================================
// 1. ESTADO GLOBAL E CONFIGURAÇÕES ORIGINAIS
// ==========================================
const service = new VernizService();
const medidas = [];
let historicoSessao = [];

// Valores padrões que servem de base para a comparação de cores (UX)
const valoresOriginais = {
  consumo: 80,
  vernizP: 5,
  vernizT: 6,
  catP: 1,
  catT: 6,
};

// Variáveis de controle para armazenar o estado das frações na tela
let vernizNumerador = 5;
let vernizDenominador = 6;
let catalisadorNumerador = 1;
let catalisadorDenominador = 6;

// ==========================================
// 2. MAPEAMENTO DOS ELEMENTOS DO DOM (HTML)
// ==========================================
// Elementos da Tela Principal

const titleAba = document.getElementById("resultTitle");
const btnAbaHistorico = document.getElementById("btnHistorico");
const containerListaNormal = document.getElementById("resultContent");
const containerHistorico = document.getElementById("historicoContent");

const resultContent = document.getElementById("resultContent");
const resultTitle = document.getElementById("resultTitle");
const inputLargura = document.getElementById("inputLargura");
const inputAltura = document.getElementById("inputAltura");
const btnConfig = document.getElementById("btnConfig");
const btnEngrenagem = document.getElementById("btnEngrenagem");
const btnCalcular = document.getElementById("btnCalcular");
const btnAdicionar = document.getElementById("btnAdicionar");

// Elementos do Modal de Configurações
const janelaConfig = document.getElementById("janelaConfig");
const btnFecharConfig = document.getElementById("btnFecharConfig");
const btnSalvarConfig = document.getElementById("btnSalvarConfig");
const inputConsumo = document.getElementById("inputConsumo");
const vernizParte = document.getElementById("vernizParte");
const vernizTotal = document.getElementById("vernizTotal");
const catalisadorParte = document.getElementById("catalisadorParte");
const catalisadorTotal = document.getElementById("catalisadorTotal");

// ==========================================
// 3. FUNÇÕES AUXILIARES E LÓGICA DE NEGÓCIO
// ==========================================

// Função que compara o valor atual com o original para mudar a cor do texto
function verificarAlteracao(inputElement, valorOriginal) {
  inputElement.addEventListener("input", function () {
    if (
      Number(inputElement.value) !== valorOriginal &&
      inputElement.value !== ""
    ) {
      inputElement.classList.add("modificado"); // Texto fica Branco
    } else {
      inputElement.classList.remove("modificado"); // Texto volta a ser Cinza
    }
  });
}

// Aplica a validação visual em todos os inputs do painel
verificarAlteracao(inputConsumo, valoresOriginais.consumo);
verificarAlteracao(vernizParte, valoresOriginais.vernizP);
verificarAlteracao(vernizTotal, valoresOriginais.vernizT);
verificarAlteracao(catalisadorParte, valoresOriginais.catP);
verificarAlteracao(catalisadorTotal, valoresOriginais.catT);

// Função para abrir o painel de configurações injetando os valores atuais
// Como deve ficar (Injetando apenas a dica visual)
function abrirConfiguracoes() {
  if (!service.config) {
    service.config = {
      consumoM2: valoresOriginais.consumo,
      proporcaoVerniz: valoresOriginais.vernizP / valoresOriginais.vernizT,
      proporcaoCatalisador: valoresOriginais.catP / valoresOriginais.catT,
    };
  }

  // Define os valores atuais apenas como dicas visuais (placeholders)
  inputConsumo.placeholder = service.config.consumoM2;
  vernizParte.placeholder = vernizNumerador;
  vernizTotal.placeholder = vernizDenominador;
  catalisadorParte.placeholder = catalisadorNumerador;
  catalisadorTotal.placeholder = catalisadorDenominador;

  // Garante que os campos de texto iniciem totalmente vazios para o usuário
  inputConsumo.value = "";
  vernizParte.value = "";
  vernizTotal.value = "";
  catalisadorParte.value = "";
  catalisadorTotal.value = "";

  janelaConfig.style.display = "flex";
}

// Função para renderizar a lista de medidas na tela
function renderizarMedidas() {
  resultContent.innerHTML = "";

  medidas.forEach(function (medida, index) {
    resultContent.innerHTML += ` 
        <div class="medida-item" data-index="${index}">
            <span>
                ${+medida.largura.toFixed(1)} x ${+medida.altura.toFixed(1)}  ${
                  medida.largura * medida.altura >= 10000
                    ? `
                        ${+((medida.largura * medida.altura) / 10000).toFixed(1)}m²
                    `
                    : `
                        ${+((medida.largura * medida.altura) / 100).toFixed(1)}cm
                    `
                } 
            </span>
            <button class="btn-remover" data-index="${index}">X</button>
        </div>
        `;
  });

  const itensMedida = document.querySelectorAll(".medida-item");
  itensMedida.forEach(function (item) {
    item.addEventListener("click", function () {
      item.classList.toggle("ativo");
    });
  });

  // ... dentro da função renderizarMedidas() ...

  const botoesRemover = document.querySelectorAll(".btn-remover");
  botoesRemover.forEach(function (botao) {
    // 1. CAPTURA A LINHA PAI (A div ou li que embrulha o texto e o botão)
    const linhaItem = botao.parentElement;

    // 2. EVENTO NA LINHA: Quando clicar nela, ativa ou desativa o "X"
    linhaItem.addEventListener("click", function () {
      // Remove a seleção de qualquer outra linha antes (opcional, para abrir um por vez)
      document
        .querySelectorAll("#resultContent div, #resultContent li")
        .forEach((el) => {
          if (el !== linhaItem) el.classList.remove("selecionado");
        });

      // Liga/Desliga a classe selecionado na linha atual
      linhaItem.classList.toggle("selecionado");
    });

    // O seu evento original do botão (Mantenha igual)
    botao.addEventListener("click", function (event) {
      event.stopPropagation(); // Evita que o clique no botão ative o clique da linha
      const index = botao.dataset.index;
      medidas.splice(index, 1);
      renderizarMedidas();
    });
  });
}

// Função para renderizar visualmente a lista de histórico
function renderizarHistorico() {
    containerHistorico.innerHTML = "";
    
    if (historicoSessao.length === 0) {
        containerHistorico.innerHTML = '<div style="color:#555; text-align:center; padding-top:20px;">Nenhum cálculo nesta seção.</div>';
        return;
    }

    historicoSessao.forEach(item => {
        // Aplica exatamente as mesmas formatações condicionais do seu bloco de resultados
        const textoArea = item.areaTotal >= 1
            ? `${+item.areaTotal.toFixed(1)}m²`
            : `${+(item.areaTotal * 100).toFixed(1)}cm`;

        const textoMlTotal = item.mlTotal >= 1000
            ? `${+(item.mlTotal / 1000).toFixed(1)}L`
            : `${+item.mlTotal.toFixed(1)}ML`;

        const textoVerniz = item.verniz >= 1000
            ? `${+(item.verniz / 1000).toFixed(1)}L`
            : `${+item.verniz.toFixed(1)}ML`;

        const textoCatalisador = item.catalizador >= 1000
            ? `${+(item.catalizador / 1000).toFixed(1)}L`
            : `${+item.catalizador.toFixed(1)}ML`;

        const div = document.createElement("div");
        div.className = "item-historico";
        
        // Estrutura visual limpa e idêntica, contendo a hora na primeira linha
        div.innerHTML = `
            <div style="font-weight: bold; color: #666; margin-bottom: 5px;">🕒 [${item.dataHora}]</div>
            <p style="margin: 4px 0;">Área Total: ${textoArea}</p>
            <p style="margin: 4px 0;">ML total: ${textoMlTotal}</p>
            <p style="margin: 4px 0;">Verniz: ${textoVerniz}</p>
            <p style="margin: 4px 0;">Catalisador: ${textoCatalisador}</p>
        `;
        containerHistorico.appendChild(div);
    });
}

// ==========================================
// 4. ESCUTADORES DE EVENTOS (GATILHOS)
// ==========================================

// Gatilhos para Abrir as Configurações (Ambos chamam a mesma função)
// btnConfig.addEventListener("click", abrirConfiguracoes);
btnEngrenagem.addEventListener("click", abrirConfiguracoes);

// Evento: Clicar em "Histórico" (Lado Direito)
btnAbaHistorico.addEventListener("click", function() {
    titleAba.classList.remove("ativa");
    btnAbaHistorico.classList.add("ativa");
    
    containerListaNormal.classList.remove("ativa");
    containerHistorico.classList.add("ativa");
    
    renderizarHistorico();
});

// Evento: Clicar em "Adicionados / Resultado" (Lado Esquerdo) para voltar
titleAba.addEventListener("click", function() {
    // Só permite clicar para voltar se não estiver ativo
    if (!titleAba.classList.contains("ativa")) {
        btnAbaHistorico.classList.remove("ativa");
        titleAba.classList.add("ativa");
        
        containerHistorico.classList.remove("ativa");
        containerListaNormal.classList.add("ativa");
    }
});

// Gatilho para Fechar sem Salvar (Botão X)
btnFecharConfig.addEventListener("click", function () {
  const inputs = [
    inputConsumo,
    vernizParte,
    vernizTotal,
    catalisadorParte,
    catalisadorTotal,
  ];
  inputs.forEach((input) => input.classList.remove("modificado"));
  janelaConfig.style.display = "none";
});

// Gatilho para Salvar as Configurações na Memória
btnSalvarConfig.addEventListener("click", function () {
  // Atualiza as variáveis de controle com o que está na tela
  vernizNumerador = Number(vernizParte.value) || vernizNumerador;
  vernizDenominador = Number(vernizTotal.value) || vernizDenominador;
  catalisadorNumerador = Number(catalisadorParte.value) || catalisadorNumerador;
  catalisadorDenominador =
    Number(catalisadorTotal.value) || catalisadorDenominador;

  // Atualiza a instância do seu serviço executando o cálculo da fração
  service.atualizarConfig({
    consumoM2: Number(inputConsumo.value),
    proporcaoVerniz: vernizNumerador / vernizDenominador,
    proporcaoCatalisador: catalisadorNumerador / catalisadorDenominador,
  });

  janelaConfig.style.display = "none";
});

// Gatilho para Adicionar Medidas
btnAdicionar.addEventListener("click", function () {
  const largura = Number(inputLargura.value);
  const altura = Number(inputAltura.value);

  if (largura <= 0 || altura <= 0) {
    alert("Informe valores válidos.");
    return;
  }

  if (resultTitle.textContent !== "Adicionados") {
    resultTitle.textContent = "Adicionados";
  }

  const medida = {
    largura: largura,
    altura: altura,
  };

  medidas.push(medida);
  renderizarMedidas();
  inputAltura.value = "";
  inputLargura.value = "";
  inputLargura.focus();
});

// Gatilho para Executar o Cálculo enviando para a API
btnCalcular.addEventListener("click", async function () {
  if (medidas.length === 0) {
    alert("Adicione ao menos uma medida.");
    return;
  }

  const data = await service.CalcularTotais(medidas);

  // Exemplo de como inserir no array dentro do bloco de sucesso do seu cálculo:
// Substitua pelas variáveis reais que guardam os seus ml calculados.
const novoRegistro = {
    dataHora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    // Faz o mapeamento aceitando as propriedades reais locais ou da API
    areaTotal: data.areaTotal !== undefined ? data.areaTotal : (data.AreaTotal || 0),
    mlTotal: data.mlTotal !== undefined ? data.mlTotal : (data.MlTotal || 0),
    verniz: data.verniz !== undefined ? data.verniz : (data.Verniz || 0),
    catalizador: data.catalizador !== undefined ? data.catalizador : (data.Catalizador || 0)
};

historicoSessao.unshift(novoRegistro);
renderizarHistorico();

  resultTitle.textContent = "Resultado";
  resultContent.innerHTML = `
        <p>Área Total: ${
          data.areaTotal >= 1
            ? `${+data.areaTotal.toFixed(1)}m²`
            : `${+(data.areaTotal * 100).toFixed(1)}cm`
        }</p>

        <p>ML total: ${
          data.mlTotal >= 1000
            ? `${+(data.mlTotal / 1000).toFixed(1)}L`
            : `${+data.mlTotal.toFixed(1)}ML`
        }</p>

        <p>Verniz: ${
          data.verniz >= 1000
            ? `${+(data.verniz / 1000).toFixed(1)}L`
            : `${+data.verniz.toFixed(1)}ML`
        }</p>

        <p>Catalisador: ${
          data.catalizador >= 1000
            ? `${+(data.catalizador / 1000).toFixed(1)}L`
            : `${+data.catalizador.toFixed(1)}ML`
        }</p>
    `;
  medidas.length = 0;
});

// REGISTRO DO SERVICE WORKER (PWA)
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
