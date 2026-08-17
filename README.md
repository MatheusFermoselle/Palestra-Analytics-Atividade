# Palestra Analytics

## Integrantes
- Matheus Fermoselle De Vita Silva (Trabalho realizado individualmente)

## Sobre o produto
O Palestra Analytics é uma plataforma SaaS fictícia criada para torcedores apaixonados por futebol que desejam analisar partidas, esquemas táticos e métricas de desempenho dos seus times com dados visuais intuitivos e estatísticas avançadas.

## Jornada de construção

### Ideia inicial
A ideia surgiu da paixão por futebol e da percepção de que os torcedores modernos querem ir além da simples transmissão do jogo, buscando entender a tática e os números por trás das partidas. Inicialmente, pensei em criar um e-commerce de artigos esportivos ou um app de ingressos fictício, mas a opção por uma plataforma de análise tática (SaaS) permitiu explorar componentes React mais ricos, como modais interativos, dashboards mockados e tabelas de planos.

### Pesquisa e referências
Foram pesquisadas landing pages de produtos SaaS consolidados (como Sofascore, WhoScored, Canva e plataformas de cursos esportivos). A paleta de cores foi inspirada nas cores tradicionais de clubes de matriz alviverde, utilizando verde esmeralda e detalhes em dourado para transmitir um tom moderno e premium.

### Ferramentas utilizadas
- React.js
- VS Code / OpenCode
- Vite
- Lucide React (ícones)

### Uso de IA
- **Modelos Utilizados:** Gemini / OpenCode LLM.
- **Aplicação:** Auxílio na estruturação de componentes React, geração dos dados mockados para o FAQ e depoimentos, e refatoração do estado do Modal de CTA.
- **Experiência:** A IA sugeriu inicialmente criar uma API fake com `json-server`, mas optei por descartar para manter a aplicação 100% client-side sem dependências externas adicionais, focando em mocks internos via React `useState`.

### Evolução da solução
- **Visual:** O layout inicial previa um fundo escuro total, mas evoluiu para uma paleta com contraste entre verde esmeralda e cartões em cinza neutro para melhorar a leitura.
- **Interatividade:** Adicionou-se o efeito Accordion no FAQ e um modal de confirmação no CTA para garantir que a página não fosse estática.
- **Layout:** Reorganização das seções para garantir que a Hero Section e a Prova Social ficassem mais próximas dos pontos de conversão.

### Resultado final
O resultado atendeu com precisão todos os requisitos da atividade. A página é responsiva, possui identidade visual marcante e simula com sucesso a jornada de conversão de um usuário. Como melhoria futura ou caso houvesse mais tempo, seria interessante integrar gráficos interativos usando bibliotecas como Chart.js ou Recharts.

## Como rodar (local)

1. Instale dependências: `npm install`
2. Rode em dev: `npm run dev`
3. Abra `http://localhost:5173` no navegador (porta padrão do Vite)

---

Documento criado como parte do exercício acadêmico. Boa apresentação!
