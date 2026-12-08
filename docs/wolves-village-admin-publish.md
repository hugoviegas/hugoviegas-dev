# Publish Wolves Village in the admin

Generated from `src/content/snapshot/core.json` and `details.json`, so the values match the PR exactly. Only Hugo can do this: Firestore writes are owner-only (Google sign-in as the owner) and no one else holds those credentials.

Why it is needed: the Vercel build runs `npm run content:snapshot`, which rewrites the snapshot from Firestore. Firestore has no Wolves Village docs, so the deployed site drops them.

## Steps

1. Open the admin and sign in with Google.
2. **Projects** → create a new doc, id `wolves-village`, and fill part 1.
3. **Project pages** → create a new doc, id `wolves-village`, and fill part 2.
4. For both, check **Missing** tags are empty, turn **Published** on and save.
5. Redeploy (Vercel → Redeploy the PR preview or the branch). The runtime refresh also picks the docs up for visitors shortly after.

## 1. Project (collection `projects`)

- ID: `wolves-village`
- Order: `20`
- Published: on
- Image: pick the **bundled** image `wolves-village` (the official logo from `assets/logo/wolves-village-logo.webp` in the game repo, on a plain dark 4:3 background). No upload needed.
- Technologies (one per line): `TypeScript`, `React`, `Vite`, `Node.js`, `Colyseus`, `Firebase`
- Detail path: `/projects/wolves-village`
- Live URL: `https://wolves.hugoviegas.dev`
- GitHub URL: leave empty (the repository is private)

### English
- Title: Wolves Village
- Description: Werewolf game for mobile, TV and web with 40 characters and 3 play modes. In progress: playable demo, not finished yet.
- Image alt text: Wolves Village logo

### Português (pt-BR)
- Title: Wolves Village
- Description: Jogo de lobisomem para celular, TV e web com 40 personagens e 3 modos de jogo. Em andamento: demo jogável, ainda não finalizado.
- Image alt text: Logo do Wolves Village

## 2. Project page (collection `projectDetails`)

- ID: `wolves-village`
- Order: `20`
- Published: on
- Stack (one per line): `TypeScript`, `React`, `Vite`, `Node.js`, `Colyseus`, `Firebase`, `Capacitor`, `Vitest`, `Playwright`

### English
- Title: Wolves Village
- Summary: A werewolf game for mobile, TV and web, made for families. It already works from first night to final vote and has a playable demo, but it is still in progress and not yet released.
- Story title / intro / story: leave empty

**Section id `status`**
- Title: Project status
- Body: Wolves Village is Hugo's most recent project and is still in progress. The game already runs a full match, but work remains and it has not been released.
- Items (one per line):
  - In progress: not a finished or launched product.
  - A playable demo is available, and it is still being built: expect unfinished parts.
  - Still to do: sound and narration, store and purchase screens, app-store releases and the public launch.

**Section id `about`**
- Title: What it is
- Body: Wolves Village is a social deduction game in the werewolf style. Players get secret roles, a hidden group of wolves hunts at night, and the village argues and votes by day. It is designed for families and ages 10+, with cartoon art and no graphic violence.
- Items (one per line):
  - 40 characters: 22 for the Village, 8 Wolves and 10 Neutral roles, each with its own art and crest.
  - 4 to 30 players per match, 6 recommended.
  - A cartoon street-theatre look, with the interface designed first and then built.

**Section id `how`**
- Title: How a match works
- Body: (empty)
- Items (one per line):
  - Secret roles: each player sees their own role card privately.
  - Night: every living player gets a night screen. Wolves choose a victim and other roles use their powers. The screen looks the same for every role, so nobody can tell who has a power.
  - Dawn: the village learns what happened overnight.
  - Day: players discuss, then vote. A tied vote means nobody is eliminated.
  - Winning: the Village wins by eliminating all the Wolves, the Wolves win when they equal or outnumber the Village, and Neutral roles win by their own goals.
  - Timers: if a player runs out of time at night, the game picks an action for them and never spends limited uses such as potions or bullets.

**Section id `modes`**
- Title: Ways to play
- Body: (empty)
- Items (one per line):
  - One device: players pass a single phone around, with a pass-the-phone screen between turns.
  - Several devices: each player joins a room with a code on their own phone.
  - Online: the same room flow, with a game server that keeps the real match state.
  - TV screen: a shared display that shows only public information, opened with the room code, no login needed.
  - Roles-only mode: the app just deals the roles, like cards, while a human narrator runs the night.

**Section id `features`**
- Title: Features
- Body: (empty)
- Items (one per line):
  - 40 characters with their own rules, art and tutorials.
  - Match setup: choose the cast, ready-made casts and player limits, and adjust night timers.
  - An illustrated rulebook inside the app.
  - An avatar creator.
  - A settings page and an installable app setup for phones.
  - Interface text in English, Portuguese and Spanish.

**Section id `built`**
- Title: What Hugo built
- Body: Hugo owns the product decisions and wrote the rules and screen specifications, then built the game as a TypeScript monorepo.
- Items (one per line):
  - Rules contract: the roles, win conditions and a fixed order for resolving each night.
  - Rules engine: a pure, deterministic package with a seeded random generator, shared by the server and the offline one-device mode.
  - Game server: Node.js and Colyseus, authoritative, sending each player only their own view of the match.
  - Web app: Vite and React, mobile first, with a separate TV mode.
  - Firebase for accounts and stored data, with security rules and local emulators for testing.
  - Tests: unit and component tests with Vitest, and browser end-to-end tests with Playwright for the one-device, several-device and online modes.

**Section id `challenges`**
- Title: Main challenges
- Body: (empty)
- Items (one per line):
  - Hidden information: the server never sends the full match state, and the night screen is identical for every role.
  - Fair resolution: results must not depend on which player confirms first, so each night follows a fixed resolution order.
  - Forty roles that interact: blocks, protections, conversions and chain reactions needed a written contract before coding.
  - One game, three ways to play: the same rules engine runs on a shared phone, on several phones and online.
  - Offline play across several devices is still an open design question.

**Section id `screens`**
- Title: Game screens
- Body: These are screens from the game's in-app rulebook, shown with sample player names. The game interface is currently in Portuguese in these images.
- Items (one per line):
  - Secret role card: only the player sees it.
  - Setting up the players on one device.
  - Night: choose a player and confirm.
  - Dawn: the village learns what happened.
  - Day vote: who does the village eliminate?
  - End of the match: the winners and a match summary.

**FAQ**

- Q: Is Wolves Village finished?
  A: No. It already runs a full match, but it is still in progress and has not been released.
- Q: Can I play it?
  A: Yes, there is a playable demo at wolves.hugoviegas.dev. It is still in progress and not the finished game. There is no public repository.
- Q: What kind of game is it?
  A: A social deduction game in the werewolf style, for families and ages 10+. Players get secret roles, wolves act at night, and the village discusses and votes by day.
- Q: How many players and characters are there?
  A: A match has 4 to 30 players, with 6 recommended. The game has 40 characters: 22 Village, 8 Wolves and 10 Neutral.
- Q: On what devices can it be played?
  A: It is built for mobile, TV and web. A match can run on one shared phone, on several phones, or online, and a TV screen can show the public side of the match.
- Q: What did Hugo build?
  A: The product and rules design, the rules engine, the game server, the web app and the tests. The character art was made with AI tools and curated by Hugo.
- Q: What is it built with?
  A: TypeScript, React and Vite on the web, Node.js with Colyseus on the server, a pure rules engine in its own package, and Firebase.

### Português (pt-BR)
- Title: Wolves Village
- Summary: Um jogo de lobisomem para celular, TV e web, feito para famílias. Ele já funciona da primeira noite até a votação final e tem uma demo jogável, mas ainda está em andamento e não foi lançado.
- Story title / intro / story: leave empty

**Section id `status`**
- Title: Status do projeto
- Body: O Wolves Village é o projeto mais recente do Hugo e ainda está em andamento. O jogo já roda uma partida completa, mas ainda há trabalho a fazer e ele não foi lançado.
- Items (one per line):
  - Em andamento: não é um produto finalizado nem lançado.
  - Há uma demo jogável, e o jogo ainda está sendo construído: espere partes inacabadas.
  - Falta: sons e narração, telas de loja e compra, publicação nas lojas de apps e o lançamento público.

**Section id `about`**
- Title: O que é
- Body: O Wolves Village é um jogo de dedução social no estilo lobisomem. Os jogadores recebem papéis secretos, um grupo escondido de lobos caça à noite, e a vila discute e vota de dia. Foi pensado para famílias e maiores de 10 anos, com arte em estilo cartoon e sem violência explícita.
- Items (one per line):
  - 40 personagens: 22 da Aldeia, 8 Lobos e 10 Neutros, cada um com arte e brasão próprios.
  - De 4 a 30 jogadores por partida, 6 recomendado.
  - Um visual cartoon de teatro de rua, com a interface desenhada primeiro e depois construída.

**Section id `how`**
- Title: Como funciona uma partida
- Body: (empty)
- Items (one per line):
  - Papéis secretos: cada jogador vê a própria carta de papel em privado.
  - Noite: todo jogador vivo tem uma tela de noite. Os lobos escolhem uma vítima e os outros papéis usam seus poderes. A tela é igual para todos os papéis, então ninguém descobre quem tem poder.
  - Amanhecer: a vila descobre o que aconteceu durante a noite.
  - Dia: os jogadores discutem e depois votam. Empate na votação significa que ninguém é eliminado.
  - Vitória: a Aldeia vence eliminando todos os Lobos, os Lobos vencem quando igualam ou superam a Aldeia, e os Neutros vencem pelos próprios objetivos.
  - Tempo: se o tempo de um jogador acabar à noite, o jogo escolhe uma ação por ele e nunca gasta usos limitados, como poções ou balas.

**Section id `modes`**
- Title: Formas de jogar
- Body: (empty)
- Items (one per line):
  - Um aparelho: os jogadores passam um único celular de mão em mão, com uma tela de passar o aparelho entre as vezes.
  - Vários aparelhos: cada jogador entra em uma sala com código no próprio celular.
  - Online: o mesmo fluxo de sala, com um servidor de jogo que guarda o estado real da partida.
  - Tela de TV: uma tela compartilhada que mostra só informações públicas, aberta com o código da sala, sem login.
  - Modo só funções: o app apenas distribui os papéis, como cartas, enquanto um narrador humano conduz a noite.

**Section id `features`**
- Title: Recursos
- Body: (empty)
- Items (one per line):
  - 40 personagens com regras, arte e tutoriais próprios.
  - Configuração da partida: escolha do elenco, elencos prontos, limites de jogadores e ajuste dos tempos da noite.
  - Um livro de regras ilustrado dentro do app.
  - Um criador de avatar.
  - Uma página de ajustes e uma configuração de app instalável para celulares.
  - Textos da interface em inglês, português e espanhol.

**Section id `built`**
- Title: O que o Hugo construiu
- Body: O Hugo cuida das decisões de produto e escreveu as regras e as especificações das telas, e depois construiu o jogo como um monorepo TypeScript.
- Items (one per line):
  - Contrato de regras: os papéis, as condições de vitória e uma ordem fixa para resolver cada noite.
  - Motor de regras: um pacote puro e determinístico, com gerador aleatório com semente, usado pelo servidor e pelo modo offline de um aparelho.
  - Servidor de jogo: Node.js e Colyseus, autoritativo, enviando a cada jogador só a própria visão da partida.
  - App web: Vite e React, mobile primeiro, com um modo de TV separado.
  - Firebase para contas e dados salvos, com regras de segurança e emuladores locais para testes.
  - Testes: testes unitários e de componentes com Vitest, e testes de ponta a ponta no navegador com Playwright para os modos de um aparelho, vários aparelhos e online.

**Section id `challenges`**
- Title: Principais desafios
- Body: (empty)
- Items (one per line):
  - Informação escondida: o servidor nunca envia o estado completo da partida, e a tela da noite é idêntica para todos os papéis.
  - Resolução justa: o resultado não pode depender de quem confirma primeiro, então cada noite segue uma ordem fixa de resolução.
  - Quarenta papéis que interagem: bloqueios, proteções, conversões e reações em cadeia exigiram um contrato escrito antes de programar.
  - Um jogo, três formas de jogar: o mesmo motor de regras roda em um celular compartilhado, em vários celulares e online.
  - Jogar offline entre vários aparelhos ainda é uma questão de design em aberto.

**Section id `screens`**
- Title: Telas do jogo
- Body: Estas são telas do livro de regras dentro do jogo, mostradas com nomes de jogadores de exemplo. A interface do jogo aparece em português nestas imagens.
- Items (one per line):
  - Carta de papel secreto: só o jogador a vê.
  - Configuração dos jogadores em um aparelho.
  - Noite: escolher um jogador e confirmar.
  - Amanhecer: a vila descobre o que aconteceu.
  - Votação do dia: quem a vila elimina?
  - Fim da partida: os vencedores e um resumo da partida.

**FAQ**

- Q: O Wolves Village já está finalizado?
  A: Não. Ele já roda uma partida completa, mas ainda está em andamento e não foi lançado.
- Q: Já posso jogar?
  A: Sim, há uma demo jogável em wolves.hugoviegas.dev. Ela ainda está em andamento e não é o jogo finalizado. Não há repositório público.
- Q: Que tipo de jogo é?
  A: Um jogo de dedução social no estilo lobisomem, para famílias e maiores de 10 anos. Os jogadores recebem papéis secretos, os lobos agem à noite, e a vila discute e vota de dia.
- Q: Quantos jogadores e personagens existem?
  A: Uma partida tem de 4 a 30 jogadores, com 6 recomendado. O jogo tem 40 personagens: 22 da Aldeia, 8 Lobos e 10 Neutros.
- Q: Em quais aparelhos dá para jogar?
  A: Ele é feito para celular, TV e web. Uma partida pode rodar em um celular compartilhado, em vários celulares ou online, e uma tela de TV pode mostrar o lado público da partida.
- Q: O que o Hugo construiu?
  A: O design de produto e de regras, o motor de regras, o servidor de jogo, o app web e os testes. A arte dos personagens foi feita com ferramentas de IA e curada pelo Hugo.
- Q: Com o que ele é feito?
  A: TypeScript, React e Vite na web, Node.js com Colyseus no servidor, um motor de regras puro em um pacote próprio, e Firebase.

