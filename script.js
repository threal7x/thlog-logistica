// ==========================================================================
//                 SISTEMA DE TELEMETRIA INTEGRADO - THLOG
// ==========================================================================

// 1. Seleção de Elementos da Interface
const tempElement = document.querySelector('.metric-value');
const chartPath = document.querySelector('.chart-svg path:first-child');
const chartGrad = document.querySelector('.chart-svg path:last-child');
const kmDoc = document.getElementById('dash-km');
const tempoDoc = document.getElementById('dash-tempo');
const truck = document.querySelector('.vehicle-marker');
const btnCalcular = document.querySelector('.btn-calculate');

// 2. Variáveis de Estado Operacional (Dados Iniciais)
let tempAtual = 4.2;
let kmAcumulado = 184;
let minutosAcumulados = 165; // Equivale a 02h 45m
let posicaoCaminhao = 40;     // Porcentagem inicial de progresso no mapa

// 3. Função de Atualização Contínua (Simulação em Tempo Real)
function loopPainelRealista() {
  if (!tempElement) return;

  // A. Simulação da Cadeia do Frio (Oscilação sutil de temperatura)
  const variacao = (Math.random() * 0.4 - 0.2);
  tempAtual = parseFloat((tempAtual + variacao).toFixed(1));

  // Mantém a temperatura dentro dos limites operacionais de segurança (3.5°C a 4.8°C)
  if (tempAtual < 3.5) tempAtual = 3.6;
  if (tempAtual > 4.8) tempAtual = 4.7;

  tempElement.textContent = `${tempAtual.toFixed(1)}°C`;

  // Alerta visual: se passar de 4.5°C o indicador fica vermelho, senão fica verde
  if (tempAtual > 4.5) {
    tempElement.style.color = "#d32f2f"; 
  } else {
    tempElement.style.color = "#2e7d32";
  }

  // B. Renderização Dinâmica do Gráfico SVG (Linha de telemetria se movendo)
  const p1 = Math.floor(Math.random() * 20) + 15;
  const p2 = Math.floor(Math.random() * 20) + 25;
  const p3 = Math.floor(Math.random() * 20) + 10;
  const p4 = Math.floor(Math.random() * 20) + 15;

  const novaLinha = `M 0 40 Q 25 ${p1}, 50 ${p2} T 100 ${p3} T 150 ${p4} T 200 20`;
  const novoGradiente = `${novaLinha} L 200 50 L 0 50 Z`;

  if (chartPath && chartGrad) {
    chartPath.setAttribute('d', novaLinha);
    chartGrad.setAttribute('d', novoGradiente);
  }

  // C. Progresso Logístico (Acúmulo de Km e Tempo durante a viagem)
  kmAcumulado += Math.floor(Math.random() * 2) + 1; // Sobe de 1 em 1 ou de 2 em 2
  minutosAcumulados += 1; // Avança o tempo minuto a minuto

  // Formata os minutos totais em padrão de horas estruturado (HHh MMm)
  const horas = String(Math.floor(minutosAcumulados / 60)).padStart(2, '0');
  const mins = String(minutosAcumulados % 60).padStart(2, '0');

  if (kmDoc) kmDoc.textContent = `${kmAcumulado} km`;
  if (tempoDoc) tempoDoc.textContent = `${horas}h ${mins}m`;

  // D. Deslocamento do Caminhão no Painel de Rotas
  posicaoCaminhao += 0.4;
  if (posicaoCaminhao > 80) posicaoCaminhao = 10; // Reinicia o percurso se chegar ao fim
  if (truck) truck.style.left = `${posicaoCaminhao}%`;
}

// 4. Inteligência Aplicada ao Botão de Cálculo (Interceptação de Inputs do Usuário)
if (btnCalcular) {
  btnCalcular.addEventListener('click', () => {
    const inputKm = document.getElementById('distancia-km').value;
    const inputCarga = document.getElementById('tipo-carga').value;
    const inputCep = document.getElementById('cep-destino').value;
    
    // Validação primária: exige que ao menos a quilometragem seja informada
    if (!inputKm || inputKm <= 0) {
      alert("Por favor, insira uma distância válida em quilômetros para calcular.");
      return;
    }

    // Processamento lógico: substitui os dados globais do sistema pelos dados do formulário
    kmAcumulado = parseInt(inputKm);
    
    // Cálculo de física operacional: tempo baseado na velocidade média logística de 80 km/h
    minutosAcumulados = Math.round((kmAcumulado / 80) * 60);
    
    // Ajuste da temperatura inicial com base no tipo de carga selecionado
    if (inputCarga === 'congelados') {
      tempAtual = -18.0; // Padrão congelados frios profundos
    } else if (inputCarga === 'resfriados') {
      tempAtual = 4.0;   // Padrão laticínios/frutas
    } else {
      tempAtual = 12.0;  // Padrão perecíveis gerais climatizados
    }

    // Formata o novo tempo de viagem calculado para exibição imediata
    const novasHoras = String(Math.floor(minutosAcumulados / 60)).padStart(2, '0');
    const novosMins = String(minutosAcumulados % 60).padStart(2, '0');
    
    // Atualiza forçadamente os elementos na tela (feedback visual instantâneo)
    if (kmDoc) kmDoc.textContent = `${kmAcumulado} km`;
    if (tempoDoc) tempoDoc.textContent = `${novasHoras}h ${novosMins}m`;
    if (tempElement) tempElement.textContent = `${tempAtual.toFixed(1)}°C`;
    
    // Reseta o ícone do veículo para o início da linha de monitoramento
    posicaoCaminhao = 10;
    if (truck) truck.style.left = `${posicaoCaminhao}%`;
    
    alert(`Rota para o CEP ${inputCep || "informado"} gerada! Painel THLOG atualizado.`);
  });
}

// 5. Inicialização Automática do Sistema Operacional
// Executa o loop a cada 3.5 segundos para manter a simulação viva em segundo plano
setInterval(loopPainelRealista, 3500);
loopPainelRealista(); // Execução imediata no primeiro carregamento da página
