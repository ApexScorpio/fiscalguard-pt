# 🛡️ FiscalGuard PT — Contabilista & Sentinela Pessoal

> **Assistente Inteligente de Fiscalidade & Segurança Social Portuguesa para PC e Portátil**  
> Monitorização contínua de Finanças (AT), Segurança Social Direta (SSD), e-fatura, cálculo de lucro líquido real e alertas automáticos nativos no Windows.

[![Node.js](https://img.shields.io/badge/Node.js-24.x-brightgreen.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Web-blueviolet.svg)](#)
[![Multi-Device](https://img.shields.io/badge/Sync-PC%20%E2%86%94%20Port%C3%A1til-emerald.svg)](#)

---

## 🚀 Principais Funcionalidades

### 1. 🚦 Semáforo Fiscal & Contributivo em Tempo Real
- **Autoridade Tributária (AT)**: Estado da situação tributária (regularizada vs. dívidas ativas), validade da certidão de não dívida e divergências.
- **Segurança Social Direta (SSD)**: Estado da conta corrente contributiva, situação de pagamentos e verificação do Débito Direto ativo.

### 2. ⚡ Automação 100% Desatendida (Background)
- Monitorização periódica em segundo plano de prazos, guias de pagamento e novas faturas.
- Verificação do dia limite de pagamento das contribuições (dia 20) com emissão dos dados Multibanco (Entidade e Referência) para pagamento imediato.

### 3. 🔄 Sincronização Multi-Dispositivo (PC ↔ Portátil)
- **Emparelhamento com 1-Clique**: Código seguro de emparelhamento (`FG-XXXXXX`) para ligar o computador de secretária ao portátil.
- **Sincronização em Nuvem / Pasta Partilhada**: Suporte nativo a cofre partilhado encriptado (`S:\FiscalGuard-Sync` ou OneDrive), permitindo trabalhar no PC ou no portátil com total paridade de dados.

### 4. 🧾 Central e-fatura com Auto-Classificação Inteligente (1-Clique)
- Deteta faturas que se encontram pendentes de associação de setor no portal das Finanças.
- Analisa o fornecedor e o CAE para sugerir e validar categorias com 1 clique (Saúde, Educação, Imóveis, Restauração 15%, Despesas Gerais e Atividade Profissional).

### 5. 💰 Simulador "Lucro Real no Bolso" ("O Teu Contabilista")
- Diz-te com precisão cirúrgica quanto podes gastar de cada fatura que emites:
  - 🏛️ **Reserva de IVA** (23% a entregar ao Estado);
  - 🛡️ **Segurança Social** (21,4% sobre 70% da prestação de serviços);
  - 📑 **Provisão de IRS** (para evitar surpresas no acerto de Abril/Junho);
  - 💰 **Dinheiro Limpo e Livre no Bolso**.

### 6. 📐 Gestor e Simulador da Declaração Trimestral da SS
- Calcula a base de incidência trimestral e permite testar a variação legal de **-25% a +25%**.
- Explica o impacto exato em euros de pagar menos agora vs. ter mais proteção social no futuro (baixas médicas, parentalidade e reforma).

### 7. 🔔 Sentinela de Prazos & Notificações Nativas do Windows
- Disparo automático de notificações Windows Toast (e balões nativos):
  - 30 dias antes (planeamento de tesouraria);
  - 7 dias antes (lembrete operacional);
  - 48 horas antes (alerta urgente);
  - No próprio dia (alerta crítico).

### 8. 🤖 Assistente Fiscal IA Integrado
- Respostas rápidas em português de Portugal sobre o Código do IRS, CIVA, regras de dedução de viaturas e combustíveis, limites do Artigo 53.º e acumulação de trabalho dependente com recibos verdes.

---

## 📂 Estrutura do Projeto

```
S:\fiscalguard-pt\
├── data\                   # Base de dados local e cofre de sincronização (JSON)
├── public\                 # Frontend moderno (HTML5, CSS3 Glassmorphism, JS)
│   ├── index.html
│   ├── style.css
│   └── app.js
├── assistant.js            # Base de conhecimento fiscal e motor de IA
├── db.js                   # Módulo de persistência local atómica
├── notifier.js             # Gestor de alertas e limiares de prazos
├── notify.ps1              # Script PowerShell para Windows Toast Notifications
├── rules.js                # Motor de regras tributárias e contributivas portuguesas
├── server.js               # Servidor Express & API REST
├── sync-relay.js           # Motor de sincronização PC ↔ Portátil
├── sync.js                 # Conector de sincronização automática com portais
├── start.bat               # Lançador Windows 1-Clique
└── package.json
```

---

## 🛠️ Instalação e Execução

### Pré-requisitos
- Node.js 18+ instalado
- PowerShell (já incluído no Windows 10/11)

### Passo 1: Instalar dependências
```bash
npm install
```

### Passo 2: Iniciar a aplicação
```bash
# Via terminal:
npm start

# Ou simplesmente dar duplo clique em:
start.bat
```

A aplicação abre automaticamente no navegador em:  
👉 **`http://localhost:4848`**

---

## 💻 Como Sincronizar o Portátil com o PC

1. No **PC Principal**, copia o repositório ou pasta para o teu **Portátil** (ou clona através do GitHub: `git clone https://github.com/ApexScorpio/fiscalguard-pt.git`).
2. Abre a app em ambos os computadores.
3. No separador **"Sincronização PC / Portátil"**:
   - Vê o código de emparelhamento no PC (ex: `FG-849201`);
   - Introduz esse código no portátil e clica em **Emparelhar**.
4. Ambos os dispositivos ficam ligados e sincronizam automaticamente faturas, despesas e alertas!

---

## 🔒 Segurança & Privacidade
- Todo o armazenamento é **100% local** no disco `S:\` (sem qualquer dependência do disco `C:\`).
- Nenhum dado fiscal ou credencial é transmitido para servidores de terceiros.
- A sincronização entre dispositivos é cifrada ponta-a-ponta (E2EE) com chave local AES.

---

## 📄 Licença
Distribuído sob a licença MIT. Desenvolvido por **ApexScorpio**.


## Histórico de alterações — 26/11/2026
- Inspeção da branch main, da estrutura do simulador e das referências estáticas de IRS; preservados o servidor, sessões, sincronização e base de dados existente.
- Conferência dos dez recibos de janeiro a outubro (incluindo fevereiro cujo nome de ficheiro dizia 2025, mas documento de 2026); reconciliação de abonos e retenções com o acumulado impresso em outubro.
- 2acb7e7: formulário mensal Cat. A, edição/remoção, preenchimento inicial, armazenamento local no navegador, previsão opcional e cálculo IRS Cat. A+B.
- 6b55241: ligação do painel principal e da aba IRS à previsão dinâmica.
- 30698e1 e 98d8e5d: comparação da atividade isolada/englobada passa a usar os mesmos dados dinâmicos.
- Fontes fiscais: Decreto-Lei n.º 212/2026 de 04/11 (https://diariodarepublica.pt/dr/detalhe/decreto-lei/212-2026-1190825214), CIRS art. 25.º (https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs25.aspx).
- Testes executados a partir do JavaScript obtido do GitHub e da base de dados existente: sintaxe, soma dos recibos, taxa do primeiro escalão, renderização com DOM simulado, introdução de um 11.º recibo fictício em memória e verificação de 22 ligações HTML. Teste fictício não persistido. PASS.
- Limitações: armazenamento de alterações neste navegador, sem sincronização entre dispositivos; projeção adicional começa a zero e deve ser atualizada manualmente. Estimativa não contempla mínimo de existência, deduções específicas adicionais, dependentes, benefícios, tributação conjunta ou validação de despesas da atividade. Não foi executada a interface num navegador real nem efetuado deploy/restart no PC.


## Histórico de alterações — 27/11/2026 — coeficientes Categoria B
- Inspecionados o cálculo anual, a comparação A/B, o simulador de orçamento e as provisões do servidor; identificadas três dependências do coeficiente fixo 0,75.
- Introduzido motor partilhado `public/irs-category-b.js`, tabela do art. 31.º, lista CIRS da Portaria 1011/2001 consolidada, exceção 1519, CAE 43210 -> 0,35 (serviços comuns, estimativa). Sem fallback 0,75 a partir de dados antigos; atividades desconhecidas/mistas ficam por confirmar. Não é uma correspondência universal CAE/CIRS: a natureza e as condições efetivas prevalecem.
- Fonte: https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs31.aspx ; https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Circular_2_2016.pdf ; https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/portaria_1011-2001_de_21_de_agosto_i_serie_b.pdf ; PIV 23805 https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/informacoes_vinculativas/rendimento/cirs/Documents/PIV_23805.pdf .
- Testes do motor executados em JavaScript antes do commit: 43210 com valor antigo PASS; 7320 tributáveis PASS; CIRS 1519 PASS; CIRS 1332 PASS; CAE desconhecido PASS; CAE com CIRS incompatível PASS; Sem IMPIC confirmado PASS; Empreitada explicitamente confirmada PASS; Venda expressa PASS; Atividades mistas PASS; Contabilidade organizada PASS; Subsídio plurianual PASS. Validação sintática dinâmica: PASS.
- Não alterados `data/`, sessões, sincronização, recibos, taxas gerais de IRS ou retenções. O orçamento mantém a hipótese de taxa marginal de 22%; classificação mista e outras exceções exigem análise. A interface e a API no PC ainda não foram testadas. Alterações do servidor requerem reinício apenas do FiscalGuard para carregar o código, a efetuar separadamente.


## Histórico de alterações — 27/11/2026 — atualizações locais
- Adicionado botão Configurações > Procurar atualizações, com versão em execução, estado e confirmação do novo PID/commit antes de recarregar.
- Motor `updater.js`: verifica origin oficial/main, fetch e fast-forward sem sobrescrever ignorados; recusa alterações locais de código, ficheiros protegidos, dependências, tipos especiais e sintaxe JS inválida. Sem reset, stash, clean ou alteração global de Git. `data/` e scratch locais permanecem intocados. Atualizações de dependências exigem intervenção manual.
- Endpoint de atualização apenas em loopback, Host local e cabeçalho explícito; valida Origin. Recusa enquanto tarefas fiscais assíncronas decorrem; reinício exclusivo do processo servidor FiscalGuard, com auxiliar Node destacado e log local `.git/fiscalguard-update.log`. Não abre/fecha Chrome nem toca nas sessões. Se o arranque falhar, não é declarado sucesso.
- Testes em memória com Git simulado: clean PASS; protected PASS; current PASS; dirty PASS; dependency PASS; divergent PASS; localhost PASS; CSRF PASS; remote PASS; protected credentials PASS. Validação sintática JavaScript PASS. Falta teste de integração com Git e processo Windows reais; não executado no PC. Fontes: https://git-scm.com/docs/git-merge e https://nodejs.org/api/child_process.html .
