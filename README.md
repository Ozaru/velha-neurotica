# Velha Neurotica

Velha Neurotica é um jogo de **tic‑tac‑toe** (Jogo da Velha) baseado em navegador, escrito com **Angular 22**. O jogo é simples, mas demonstra várias funcionalidades interessantes:

* Um **oponente de IA** construído com a biblioteca de redes neurais **brain.js**.
* Testes unitários escritos com **Vitest**.
* Um pequeno pipeline de implantação que publica a aplicação no GitHub Pages.

## Pré‑requisitos

| Ferramenta | Versão mínima | Observações |
|------------|---------------|-------------|
| **Node.js** | `>=20.0` | LTS recomendada |
| **npm** | `>=10.0` | Vem com Node.js 20 |
| **Angular CLI** | `22.3.0` | Instalada via `npm install -g @angular/cli@22.3.0` |

Se preferir o Yarn, troque os comandos `npm` abaixo pelos equivalentes do `yarn`.

## Começando

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/ozaru/velha-neurotica.git
cd velha-neurotica
npm ci
```

Inicie o servidor de desenvolvimento local:

```bash
npm start
```

O aplicativo será servido em <http://localhost:4200>. Ele recarrega automaticamente quando há alterações nos arquivos.

## Desenvolvimento

### Comandos do Angular CLI

* `ng serve` – inicia o servidor de desenvolvimento.
* `ng generate component <nome>` – cria um novo componente.
* `ng build` – compila o projeto para produção.
* `ng test` – executa os testes unitários.
* `ng e2e` – executa testes de ponta‑a‑ponta (ainda não há testes).

### Estrutura do Código

```
src/
 ├─ app/
 │   ├─ services/
 │   │   ├─ jogo.ts          ← lógica do jogo
 │   │   ├─ npc.service.ts   ← wrapper de IA
 │   │   └─ treino.json      ← pesos do modelo pré‑treinado
 │   ├─ app.ts               ← componente principal
 │   ├─ app.html             ← template raiz
 │   └─ ...
 └─ assets/
     └─ introducao.md        ← introdução em Markdown
```

O estado central do jogo está em **`jogo.ts`**; ele expõe a API pública usada pelo componente raiz. A lógica de IA é um wrapper fino sobre `brain.js`, que carrega um modelo pré‑treinado do **`treino.json`**.

## Construindo

Para produção:

```bash
npm run build
```

O resultado fica em `dist/velha-neurotica`. Para uma pré‑visualização rápida, você pode servir a pasta com um servidor estático:

```bash
npm run serve
```

O script `serve` usa `http-server` para expor a aplicação compilada na porta 8080.

## Testes

Os testes unitários usam **Vitest** e ficam em `src/app/services/*.spec.ts`.

Para rodar os testes uma vez:

```bash
npm test
```

Para modo observador que re‑executa quando há mudanças:

```bash
npm run watch
```

> **Dica**: se um teste falhar, o console exibirá a diferença e a pilha de chamadas.

## Implantação

O projeto possui um pequeno workflow de GitHub Actions (não incluído) que dispara em `push` para `main` e executa:

1. `npm ci` para instalar dependências.
2. `npm run build -- --configuration production` para compilar.
3. `npx angular-cli-ghpages --dir=dist/velha-neurotica/browser --no-silent` para publicar em `https://ozaru.github.io/velha-neurotica/`.

Você pode implantar manualmente via CLI:

```bash
npm run github-deploy
```

## Arquitetura do Projeto

* **App Module** – inicializa `AppComponent` e importa `MarkdownModule` para renderizar Markdown.
* **Game Service** – `Jogo` mantém estado e lógica.
* **NPC Service** – encapsula a rede neural. Carrega o JSON na construção e expõe `escolherJogada`.
* **UI** – grid simples de botões representando o tabuleiro 3×3. A UI se atualiza via detecção de mudança Angular.

## Motor de IA

O modelo de IA é um perceptron multi‑camada treinado para jogar tic‑tac‑toe. Os dados de treinamento ficam em `treino.json`. O serviço carrega a rede uma vez, então a primeira jogada é instantânea.

Para experimentar um novo treinamento:

```bash
node scripts/train.js
```

> **Observação**: o script de treinamento não está no repositório; você pode adicioná‑lo se desejar.

## Contribuindo

1. Fork o repositório.
2. Crie um branch de feature: `git checkout -b feature/foo`.
3. Rode `npm ci` e `npm test` para garantir que todos os testes passam.
4. Envie um pull request.

### Estilo

* Use `npm run lint` (pré‑configurado com ESLint + Prettier).
* Todo código deve compilar (`tsc --noEmit`).

### Testes

Adicione testes unitários para qualquer nova lógica de serviço ou componente.

Todos os testes devem passar localmente antes de enviar.

## Licença

Este projeto está licenciado sob a **Licença MIT**.

---

Se você encontrar algum problema ou tiver dúvidas, sinta‑se à vontade para abrir uma issue ou entrar em contato nos Discussions do projeto.
