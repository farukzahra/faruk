# agents.md — Faruk Resume Site

Guia para agentes/IA que editam este projeto. **Leia antes de alterar CSS ou layout.**

## Regra principal

Não invente padrões novos. Reutilize classes, variáveis e blocos já definidos em `frontend/src/styles.css`. Se precisar de algo diferente, estenda o padrão existente e documente aqui.

Stack completa: **`docs/ARQUITETURA.md`** (Vue 3 + Vuetify + Express).

---

## Agent workflow (skills)

Skills em `.agents/skills/` (origem: `../faruk_base`, filtradas para este stack). Fonte de verdade do **quando** usar:

```
brainstorming
  → writing-plans
  → implement (vue-best-practices + frontend-design / nodejs-backend-patterns / tdd)
  → verification-before-completion
  → /commit-push ou "Commita" (skill commit-push + caveman-commit + push)
```

| Fase | Skill | Regra |
|------|-------|-------|
| Design | `brainstorming` | Sem código até design aprovado; spec em `docs/superpowers/specs/` |
| Plano | `writing-plans` | Plano em `docs/superpowers/plans/` |
| UI Vue | `vue-best-practices`, `frontend-design` | Respeitar padrões em `styles.css` + este doc |
| API Express | `nodejs-backend-patterns` | Ao tocar `server.js` / `lib/` |
| Testes | `tdd`, `playwright-best-practices` | Quando houver testes / E2E |
| Debug | `systematic-debugging` | Causa raiz antes de patch |
| Done | `verification-before-completion` | Evidência (build/test) antes de afirmar sucesso |
| Commit | `.agents/skills/commit-push/SKILL.md` (Agent Host), `.github/prompts/commit-push.prompt.md` (Copilot Local), `.cursor/commands/commit-push.md` (Cursor) + `caveman-commit` | Só com pedido explícito / `/commit-push` / "Commita" |

Lock externo: `skills-lock.json`. Restaurar após clone: `npx skills experimental_install` (se disponível).

**Não copiados** de faruk_base (fora do stack): `prisma-*`, `vercel-react-best-practices`, `semantic-version`.

---

## Instruções do usuário (atualizar sempre)

**Sempre que o usuário der uma ordem nova**, registrar nesta seção antes de encerrar a tarefa.

| Ordem | O que fazer |
|---|---|
| **Enviar Currículo** | Ícone avião → dialog (destinatário, assunto editável, idioma EN/PT, pretensão salarial opcional) → API `/api/send-resume` via **Gmail API**. Corpo do e-mail montado no servidor conforme idioma. Remetente: `farukz@gmail.com`. **BCC** automático para o mesmo endereço (`GMAIL_USER`). Local: `.env` + `npm run google:auth`. Produção: secrets no GitHub. Renovar token: `npm run google:auth` → `npm run sync:gmail` (GitHub + VPS). Deploy copia PDF de `public/assets` para `dist/assets` após build. |
| **Rodapé / Sobre** | Rodapé global (`AppFooter.vue`) fora do `.resume`; oculto em `@media print` (não entra no PDF). Link **Sobre** → `/about` com tabelas da skill `semantic-version` + histórico de `docs/release-history.json` via `GET /api/release-history`. Bump de versão só em `/commit-push`. |
| **My Projects** | Link no header (após LinkedIn) e rodapé → `/projects`. Cards de `docs/projects.json` via `GET /api/projects`. Para cadastrar projeto de outro repo: colar prompt de `docs/projects-card-prompt.md` no agente daquele projeto e adicionar o JSON retornado em `docs/projects.json`. **Visual:** Hallmark **Lumen · Night Foundry** (estilo Cinder) — ilha escura isolada; spec em `docs/superpowers/specs/2026-07-20-projects-lumen-design.md`; skill em `.agents/skills/hallmark`. |
| **Ao terminar task** | Subir ambiente local (`npm run dev`) se não estiver no ar; rodar `npm run dev:check` com sucesso antes de compartilhar a URL **http://localhost:5173/** (Vite + proxy `/api` → :3000). |
| **"Commita" / pedido de commit** | Commitar **tudo** que estiver pendente + **push** para `origin/main` (dispara deploy). Mensagem em Conventional Commits, **em inglês**. Preferir `/commit-push`. **Após push:** verificar GitHub Actions (`Deploy VPS`); se falhar, ler logs, corrigir e push de novo até passar. |
| **Migrar para Vue 3** | Seguir `docs/ARQUITETURA.md` — Vue 3 + Vuetify + Express; Caddy `reverse_proxy` :3000 |
| **Logs / debug VPS** | SSH via chave compartilhada (ver seção **VPS — acesso e logs** abaixo). Log da app: `/var/log/faruk.log`. Erro Gmail comum: `Send error: invalid_grant` → renovar `GOOGLE_REFRESH_TOKEN`. |
| **GitHub PAT** | Já temos. Usar `GITHUB_TOKEN` do `.env` local (não commitar). Cópia canônica: `C:/repo/secrets/github/pat.txt`. Serve para `npm run github:secrets` / `npm run sync:gmail`. |
| **Skills / Faruk Base** | Manter skills alinhadas a `../faruk_base` quando fizer sentido (Vue/Express/superpowers). Novas features: seguir workflow brainstorming → writing-plans antes de implementar. |
| **Currículo Phase A** | Conteúdo ATS em `ResumeView.vue`. **Visual:** Lumen Night Foundry em `/`, `/projects`, `/about`; menu global `AppTopNav.vue` (Resume · My Projects · About). |
| **Alterar currículo** | **Fonte de verdade:** `ResumeView.vue` (HTML do CV). **Posicionamento canônico:** `docs/profile.json` (`headline`, `title`, `keywords`, `summaryOpening`, `siteTitle`, `emailSubject`) — `title` + `keywords` precisam concatenar exatamente na `headline`. Sempre que mudar conteúdo ou posicionamento do CV, atualizar **todos** os artefatos derivados **na mesma task** (não deixar para depois): (1) `docs/linkedin-paste.md` (headline, about, experience, education, certifications, languages, skills); (2) `frontend/index.html` (`<title>`) e `dev-check.config.json` (`bodyIncludes`); (3) `lib/email-content.js`, `frontend/src/lib/send-resume.ts` e `SendResumeDialog.vue` se cargo/assunto mudou; (4) `docs/email-preview.md`; (5) `npm run pdf` → `frontend/public/assets/Faruk Zahra - CV - Resume.pdf` + cópia em `frontend/dist/assets/`; (6) `npm run test:e2e -- e2e/resume-pdf.spec.js` para baixar e conferir conteúdo e links; (7) `npm run check:profile` precisa passar. **Nunca** declarar currículo atualizado sem HTML + PDF sincronizados e verificados. |
| **Posicionamento / headline** | `docs/profile.json` é a fonte única. `npm run check:profile` falha se site, PDF, e-mails, pack do LinkedIn ou docs divergirem. O LinkedIn em si não tem API pessoal: copiar a headline do pack e colar manualmente no perfil. |
| **PDF do currículo** | Gerar com `npm run pdf` (Playwright/Chromium + `@media print`, tema Lumen). Saída: `frontend/public/assets/Faruk Zahra - CV - Resume.pdf` (+ cópia em `frontend/dist/assets/`). **Download e Enviar Currículo usam este arquivo.** **Checklist obrigatório após qualquer alteração em `ResumeView.vue`:** (1) `npm run dev` no ar → abrir `http://localhost:5173/` e confirmar texto novo no HTML; (2) `npm run pdf` sem erro; (3) rodar `npm run test:e2e -- e2e/resume-pdf.spec.js` para baixar o PDF e conferir blocos e contagem exata de palavras; (4) se `frontend/dist` existir, copiar PDF para `frontend/dist/assets/`. Ver também **Alterar currículo**. **Visual obrigatório:** o PDF mantém o fundo do site em **todas** as páginas e nenhuma seção é cortada entre páginas (ver **Print**). **Links:** `scripts/generate-resume-pdf.mjs` reescreve todo `href` interno para `https://www.faruk.dev.br` antes do `page.pdf()`; o teste E2E falha se o PDF apontar para `127.0.0.1` ou `localhost`. **Tamanho:** o download do currículo tem de ficar **abaixo de 1 MB**. A foto usada no PDF é `frontend/public/assets/profile-print.jpg` (JPEG 500 px, ~57 KB), gerada pelo próprio `npm run pdf` e aplicada no `@media print` via `content: url("/assets/profile-print.jpg")`; o `profile.png` de 800 px fica só para a tela. |
| **Comando `/commit-push` no Agent Host** | Agent Host não carrega prompt files (`.github/prompts/*.prompt.md`); usar a skill `.agents/skills/commit-push/SKILL.md` como workflow descobrível. `.github/prompts/commit-push.prompt.md` e `.cursor/commands/commit-push.md` permanecem para Copilot Local e Cursor. Skills novas entram na descoberta do host ao iniciar/recarregar a sessão. |
| **LinkedIn** | Sem API pessoal para editar About/Experience. Texto para colar: `docs/linkedin-paste.md` (manter sincronizado com `ResumeView.vue` — ver **Alterar currículo**). |
| **Gmail sem renovar toda hora** | OAuth no projeto GCP **`faruk-home`** (não `nfe-bot`). Público-alvo deve estar **Em produção**. Diagnóstico: `npm run gmail:status:prod`. **Não** rodar `google:auth` “por precaução” — cada `prompt=consent` cria token novo e pode invalidar o de produção (limite 50/user/client). Só reautorizar quando `/api/email-health` falhar. Depois: `npm run google:auth -- --force` → `npm run sync:gmail`. Cofre: `../secrets/google-cloud/faruk-oauth.md`. Monitoramento: workflow `Gmail health check` (seg/qui). |
| **Triggerzinhas (Cursor/Copilot) no OpenCode** | OpenCode **não** lê `.cursor/commands/` nem `.github/prompts/`. O que ele lê: `AGENTS.md`, `.agents/skills/*/SKILL.md` (skills → `@id`) e `.opencode/commands/*.md` (comandos → `/id`). Comandos nativos gerados por `../agent-skills/scripts/sync-agent-conventions.ps1`: globais em `~/.config/opencode/commands/` (`init`, `recap`, `commit-push`, `handoff`) e por repo em `.opencode/commands/` (espelho do `.cursor/commands/` + `description` do `.github/prompts/`). O script é idempotente — re-rodar não reescreve arquivo sem mudança. |

---

## Arquivos

| Arquivo | Função |
|---|---|
| `frontend/src/views/ResumeView.vue` | Estrutura do currículo (ordem do DOM = ordem mobile) — **fonte de verdade do conteúdo** |
| `docs/linkedin-paste.md` | Texto para colar no LinkedIn (sincronizar ao alterar CV) |
| `docs/profile.json` | Posicionamento canônico (`headline`, `title`, `keywords`, assunto de e-mail) |
| `scripts/check-profile-sync.mjs` | `npm run check:profile` — falha se os artefatos divergirem da headline canônica |
| `lib/email-content.js` | Corpo e assunto default do e-mail Enviar Currículo |
| `scripts/generate-resume-pdf.mjs` | Gera PDF via Playwright (`npm run pdf`) e a foto de impressão `profile-print.jpg` |
| `frontend/public/assets/profile-print.jpg` | Foto JPEG 500 px usada só no print/PDF (mantém o download abaixo de 1 MB) |
| `frontend/src/styles.css` | Único stylesheet - todo padrão visual está aqui |
| `frontend/src/components/SendResumeDialog.vue` | Dialog Vuetify + POST `/api/send-resume` |
| `frontend/src/components/AppFooter.vue` | Rodapé do site (link Sobre; oculto no print/PDF) |
| `frontend/src/views/AboutView.vue` | Página `/about` — versionamento e histórico de releases |
| `frontend/src/views/ProjectsView.vue` | Página `/projects` — cards dos projetos |
| `frontend/src/router/index.ts` | Vue Router (`/` currículo, `/about`, `/projects`) |
| `docs/projects.json` | Catálogo de projetos (fonte da página My Projects) |
| `docs/projects-card-prompt.md` | Prompt pronto para agentes de outros repos fornecerem dados do card |
| `docs/release-history.json` | Histórico semântico de releases (fonte da página Sobre) |
| `.agents/skills/semantic-version/` | Skill de bump de versão (copiada do faruk_base) |
| `frontend/src/lib/api.ts` | Cliente axios |
| `frontend/src/plugins/vuetify.ts` | Tema Vuetify `faruk` |
| `lib/gmail.js` | Gmail API (OAuth refresh token) |
| `server.js` | Express: serve `frontend/dist` + API |
| `scripts/google-auth.js` | Autorização OAuth local (`npm run google:auth`) |
| `scripts/deploy-vps.sh` | Deploy VPS + build + Caddy + PM2 |
| `package.json` | Scripts raiz (`npm run dev`, `npm start`) |
| `.env` | Credenciais locais (não commitar) |
| `frontend/public/assets/` | Foto, PDF, imagens |
| `.agents/skills/` | Skills do agente (brainstorming, Vue, etc.) |
| `.agents/skills/commit-push/SKILL.md` | Skill `/commit-push` para Agent Host |
| `.github/prompts/commit-push.prompt.md` | Prompt `/commit-push` para Copilot Local |
| `.cursor/commands/commit-push.md` | Comando `/commit-push` para Cursor |
| `e2e/resume-pdf.spec.js` | Teste de download real e comparação do conteúdo do PDF |
| `docs/superpowers/specs/` | Design specs aprovadas |
| `docs/superpowers/plans/` | Planos de implementação |

---

## Gmail API

### Google Cloud (uma vez)

1. Enable **Gmail API**
2. OAuth client: **Web application**
3. Redirect URI: `http://localhost:3333/oauth2callback`
4. OAuth consent screen → **Test users** → `farukz@gmail.com`

### Local

```bash
cp .env.example .env   # preencher CLIENT_ID e SECRET
npm run google:auth    # gera GOOGLE_REFRESH_TOKEN no .env
npm run build          # frontend/dist
npm start              # ou npm run dev (Vite :5173 + API :3000)
```

### GitHub Secrets (produção)

| Secret | Valor |
|---|---|
| `GOOGLE_CLIENT_ID` | Client ID do Google Cloud |
| `GOOGLE_CLIENT_SECRET` | Client Secret |
| `GOOGLE_REFRESH_TOKEN` | Token do `npm run google:auth` |
| `GMAIL_USER` | `farukz@gmail.com` (opcional) |

Deploy escreve `.env`, roda `npm run build`, reinicia PM2 e configura Caddy `reverse_proxy` → `:3000`.

### Validade do refresh token (não parametrizável)

**Não existe configuração de “1 ano” no `.env` ou no código.** O Google define a vida do `GOOGLE_REFRESH_TOKEN`:

| Status do app (OAuth consent screen) | Comportamento |
|---|---|
| **Testing** | Refresh token **expira em 7 dias** → `invalid_grant` |
| **In production** | Sem expiração por calendário; vale até revogação, 6 meses sem uso, ou **limite de 50 tokens** por usuário/cliente |

O código renova o **access token** automaticamente. O que quebra é o **refresh token** em si.

**Evidência deste projeto (set/2026):** deploys com `EMAIL_HEALTH_OK` de **28/jul a 06/set** (~40 dias). Isso **não** é ciclo de 7 dias (Testing). Causa provável do `invalid_grant` de set/2026: várias execuções de `npm run google:auth` (cada uma com `prompt=consent`) sem `sync:gmail`, acumulando tokens até revogar o mais antigo (o que estava no GitHub/VPS).

**Tática correta:**

1. [OAuth consent screen](https://console.cloud.google.com/auth/audience?project=110995015738) → **In production** (ainda recomendado; separado de “deploy na VPS”)
2. Limpar acessos antigos em https://myaccount.google.com/permissions
3. `npm run google:auth -- --force` **somente** quando `npm run gmail:status:prod` falhar
4. **Sempre** `npm run sync:gmail` na mesma sessão
5. Workflow agendado `.github/workflows/gmail-health.yml` alerta antes do usuário perceber

**Manutenção eventual:** reautorizar só se `invalid_grant` voltar (revogação manual, 6+ meses parado, etc.).

---

## Variáveis CSS (`:root`)

```css
--navy-dark: #1a3d63;      /* sidebar desktop */
--navy-light: #3d7ab8;     /* títulos, links, timeline */
--text-dark: #1a1a1a;
--text-muted: #444;
--border: #d0d8e0;         /* separadores de seção */
--scale: 1;                /* mobile */
--sidebar-width: 240px;
--photo-size: 120px;
--page-pad-x: 20px;
--page-pad-y: 24px;
```

Desktop (`min-width: 821px`): `--scale: 2`, `--sidebar-width: 480px`, paddings maiores.

**Sempre use `calc(... * var(--scale))` para tamanhos derivados do scale.**

---

## Breakpoint único

- **Mobile:** `max-width: 820px` — coluna única, fundo branco, foto oculta
- **Desktop:** `min-width: 821px` — grid 2 colunas, sidebar azul à esquerda

Não criar outros breakpoints sem atualizar este doc.

---

## Layout

### Mobile (coluna única, ordem do DOM)

1. `.resume-header` — nome, cargo, contatos  
2. `.resume-summary`  
3. `.resume-sidebar` — skills, languages, certifications (branco)  
4. `.resume-experience` → `.resume-education` → `.resume-roles`

### Desktop (CSS Grid)

```text
grid-template-areas:
  "sidebar header"
  "sidebar summary"
  "sidebar experience"
  "sidebar education"
  "sidebar roles"
```

Classes de área: `.resume-header`, `.resume-summary`, `.resume-sidebar`, `.resume-experience`, `.resume-education`, `.resume-roles`.

---

## Separador entre seções (padrão do site)

**Este é o único “quebra” visual entre blocos.** Não usar `border-top` customizado, margens extras ou `page-break` salvo pedido explícito.

```css
.main-section,
.sidebar-section {
  margin-bottom: calc(22px * var(--scale));
  padding-bottom: calc(18px * var(--scale));
  border-bottom: calc(1px * var(--scale)) solid var(--border);
}
```

Remover borda só no **último** bloco de cada coluna:

- `.main-section:last-child` — última seção do fluxo principal  
- `.sidebar .sidebar-section:last-child` — **somente desktop** (sidebar azul)

**Importante:** no mobile, a última `.sidebar-section` (Certifications) **mantém** `border-bottom` porque Experience vem depois no DOM. Não usar `.sidebar-section:last-child` globalmente para remover borda.

O header usa o mesmo separador via `.header { border-bottom: ... }`.

---

## Títulos de seção

Compartilhados por `.main-section > h2` e `.sidebar-section > h2`:

- Ícone circular: `.section-icon` + Font Awesome dentro  
- Cor mobile/desktop conteúdo: `var(--navy-light)`  
- Desktop sidebar: `.sidebar .sidebar-section > h2 { color: #fff }` e ícones brancos

---

## Sidebar

| Viewport | Fundo | Texto listas | Foto |
|---|---|---|---|
| Mobile | branco | `--text-muted` | oculta |
| Desktop | `--navy-dark` | `#fff` | visível |

Skills no mobile: tags via `.sidebar-section--skills ul/li` (flex wrap, pills azul claro).

---

## Header e contatos

- `.header` — separador inferior padrão  
- `.contact` — coluna no mobile, row wrap no desktop  

---

## Timeline e roles

- `.timeline` — linha vertical `--navy-light`, marcadores circulares  
- `.roles-grid` — 2 colunas mobile, 4 colunas desktop  

---

## Print

O PDF é gerado do próprio site (`npm run pdf`), então o `@media print` reproduz a superfície Lumen e não só reseta fundo/sombra. Regras atuais em `styles.css`:

- **Fundo em todas as páginas:** a grade/papel fica no `html` (canvas), `body`/`.v-application`/`.resume` ficam transparentes. Sem isso o fundo escuro parava onde o conteúdo terminava na última página.
- **Painel da sidebar:** `.sidebar::before` com `position: fixed` (`width: var(--sidebar-width)`, `height: 100%`, `z-index: -1`) repete o painel em cada página. O gradiente quente continua no próprio `.sidebar` para não reiniciar a cada página.
- **Sem quebra de seção:** `.sidebar-section`, `.roles-grid article` e os `h2` de seção usam `break-inside: avoid`; `h2`, `h3` e `.location` usam `break-after: avoid`. Isso evita ícone/título de seção cortado na virada de página (ex.: Certifications).
- **Sem** `page-break-before` — o fluxo continua natural; só se evita quebrar *dentro* de um bloco pequeno.
- **Foto leve:** `.profile-photo img` recebe `content: url("/assets/profile-print.jpg")` no print. O JPEG de 500 px é gerado pelo `npm run pdf` antes do build e substitui o `profile.png` de 800 px, que sozinho levava o PDF a ~1,2 MB. O download precisa continuar abaixo de 1 MB.

Ao mexer nisso, rode `npm run pdf` e confira as 2 páginas renderizadas (ícones completos, foto nítida e fundo cobrindo a página inteira).

---

## Deploy

- Push em `main` → GitHub Actions → SSH VPS → `scripts/deploy-vps.sh`  
- Path VPS: `/opt/faruk`  
- Domínio: `faruk.dev.br`

---

## Credenciais locais (não commitar)

| Variável / recurso | Onde está |
|---|---|
| `GOOGLE_*` / `GMAIL_USER` | `.env` na raiz do faruk |
| `GITHUB_TOKEN` (PAT, escopo `repo`) | `.env` do faruk **e** cópia canônica em `C:/repo/secrets/github/pat.txt` |
| Chave SSH VPS | `C:/repo/secrets/vps/ssh/github-actions-vps-shared` |

Scripts que usam o PAT: `npm run github:secrets`, `npm run sync:gmail`.

---

## VPS — acesso e logs

Credenciais e guia completo ficam no repo **financeiro** (mesma VPS multisite):

| Recurso | Caminho |
|---|---|
| Chave SSH (GitHub Actions / agentes) | `C:/repo/secrets/vps/ssh/github-actions-vps-shared` |
| Guia deploy multisite | `../financeiro/planos/guia-deploy-vps.local.md` |
| Chave alternativa local | `~/.ssh/faruk-vps-deploy` (pode não estar autorizada na VPS) |

### SSH

```bash
ssh -i C:/repo/secrets/vps/ssh/github-actions-vps-shared root@92.112.177.249
```

| Campo | Valor |
|---|---|
| Host | `92.112.177.249` |
| User | `root` |
| Port | `22` |
| App path | `/opt/faruk` |

### Onde ver logs

A VPS **não tem PM2** instalado para o faruk — o processo roda com `nohup node server.js` (ver `scripts/deploy-vps.sh`).

| O quê | Comando / path |
|---|---|
| **Log principal da app** | `tail -100 /var/log/faruk.log` |
| Processo Node | `ps aux \| grep 'node server.js'` |
| `.env` produção | `/opt/faruk/.env` (Gmail secrets) |
| Caddy | `/etc/caddy/Caddyfile` |

Erros de `/api/send-resume` aparecem em `/var/log/faruk.log` como `Send error: <mensagem>` (ver `server.js`).

### Diagnóstico conhecido (2026-07-09)

500 em `POST /api/send-resume` → log em `/var/log/faruk.log`:

```text
Send error: invalid_grant
```

**Causa:** `GOOGLE_REFRESH_TOKEN` expirado ou revogado na VPS / GitHub Secrets.  
**Causa frequente:** app OAuth ainda em **Testing** (tokens expiram em **7 dias** — ver seção Gmail API).  
**Correção:** publicar app em **In production** no Google Cloud, rodar `npm run google:auth` localmente, atualizar secret `GOOGLE_REFRESH_TOKEN` no GitHub e redeploy (ou editar `/opt/faruk/.env` + reiniciar o processo Node).

---

## Checklist antes de commitar CSS

- [ ] Li `frontend/src/styles.css` e este `agents.md`  
- [ ] Reutilizei variáveis e classes existentes  
- [ ] Separadores = `border-bottom` padrão de seção  
- [ ] Breakpoint 821px respeitado  
- [ ] Testei mobile (coluna branca) e desktop (sidebar azul)

## Superpowers workflow

| Phase | Skill | Output |
|-------|-------|--------|
| Design | `brainstorming` | Approved design â†’ `docs/superpowers/specs/YYYY-MM-DD-*-design.md` |
| Plan | `writing-plans` | `docs/superpowers/plans/YYYY-MM-DD-*.md` |
| Build | stack skills + `tdd` | Code + tests |
| Verify | `verification-before-completion` | Evidence before "done" |
| Debug | `systematic-debugging` | Root cause before fix |
| Ship | `/commit-push` | `semantic-version` + `caveman-commit` + push + CI |

**Gates:** no feature code before approved spec; no "done" without verification; version bump only on `/commit-push`.

Invoke `/init` to (re)bootstrap skills and folders.
## Agent automation (mandatory)

Before manual steps (login, browser click, "run this yourself"): read **`automate-before-manual`** (`.agents/skills/`). If the user refuses manual work, also **`dont-be-lazy`**. Secrets vault: `../secrets/` (see `AGENTS.md` or `secrets.local.md`). Cursor rule: `.cursor/rules/automate-before-manual.mdc`.

Invoke `/init` to (re)install skills and this rule.
