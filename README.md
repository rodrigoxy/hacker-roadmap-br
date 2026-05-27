# 🔐 Hacker Roadmap BR

<div align="center">

![Hacker Roadmap BR](https://img.shields.io/badge/Hacker%20Roadmap-BR-00ff41?style=for-the-badge&logo=kalilinux&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Ready-00d4ff?style=for-the-badge&logo=github)
![License](https://img.shields.io/badge/License-MIT-bc00ff?style=for-the-badge)
![Language](https://img.shields.io/badge/Language-PT%20%7C%20EN-ffe600?style=for-the-badge)

**O roadmap definitivo para hacking ético e pentest em português.**  
*Do zero ao profissional. Estruturado, prático e atualizado.*

[🚀 Ver Demo](#) • [📖 Documentação](#módulos) • [🤝 Contribuir](#contribuindo)

</div>

---

```
██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗     ██████╗  ██████╗  █████╗ ██████╗ ███╗   ███╗ █████╗ ██████╗     ██████╗ ██████╗ 
██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗    ██╔══██╗██╔═══██╗██╔══██╗██╔══██╗████╗ ████║██╔══██╗██╔══██╗    ██╔══██╗██╔══██╗
███████║███████║██║     █████╔╝ █████╗  ██████╔╝    ██████╔╝██║   ██║███████║██║  ██║██╔████╔██║███████║██████╔╝    ██████╔╝██████╔╝
██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██╔══██╗    ██╔══██╗██║   ██║██╔══██║██║  ██║██║╚██╔╝██║██╔══██║██╔═══╝     ██╔══██╗██╔══██╗
██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██║  ██║    ██║  ██║╚██████╔╝██║  ██║██████╔╝██║ ╚═╝ ██║██║  ██║██║         ██████╔╝██║  ██║
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝    ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═════╝ ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝         ╚═════╝ ╚═╝  ╚═╝
```

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Screenshots](#screenshots)
- [Funcionalidades](#funcionalidades)
- [Módulos](#módulos)
- [Tecnologias](#tecnologias)
- [Instalação](#instalação)
- [Deploy no GitHub Pages](#deploy-no-github-pages)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Roadmap Futuro](#roadmap-futuro)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## 🎯 Sobre o Projeto

**Hacker Roadmap BR** é um portal interativo de estudos para hacking ético e pentest, desenvolvido para a comunidade brasileira de segurança da informação. O projeto oferece uma trilha estruturada e progressiva do nível iniciante ao profissional, com conteúdo em **Português** e **English**.

### Inspirado em:
- [WebAppPentestRoadmap](https://github.com/ossamayasserr/WebAppPentestRoadmap)
- [Hacker-Roadmap (Hacking-Notes)](https://github.com/Hacking-Notes/Hacker-Roadmap)
- [hacker-roadmap (sundowndev)](https://github.com/sundowndev/hacker-roadmap)

---

## 📸 Screenshots

> *Screenshots gerados após deploy no GitHub Pages*

| Home | Módulo | Terminal |
|------|--------|----------|
| ![Home](docs/screenshot-home.png) | ![Module](docs/screenshot-module.png) | ![Terminal](docs/screenshot-terminal.png) |

---

## ✨ Funcionalidades

### 🖥️ Interface
- [x] Visual hacker/neon terminal (verde + ciano)
- [x] Tema dark profissional
- [x] Efeito Matrix rain animado no fundo
- [x] Glitch effect no título principal
- [x] Partículas flutuantes de fundo
- [x] Efeito scanlines ativável
- [x] Relógio digital em tempo real
- [x] Sidebar interativa com busca
- [x] Layout responsivo (mobile/tablet/desktop)
- [x] Fontes estilo terminal (Share Tech Mono, Orbitron, VT323)

### 📚 Conteúdo
- [x] 19 módulos completos de estudo
- [x] +150 tópicos com teoria e prática
- [x] Checklists interativas por módulo
- [x] Tabs: Visão Geral, Checklist, Ferramentas, Recursos, Desafios, Projetos
- [x] Roadmap visual com fases (Iniciante → Intermediário → Avançado → Pro)
- [x] OWASP Top 10 detalhado
- [x] Certificações com timeline de carreira
- [x] Code blocks com sintaxe destacada
- [x] Projetos práticos com código fonte (Port Scanner, Subdomain Enum, Recon Automation)

### 🔧 Sistema
- [x] Terminal embutido com comandos reais (`help`, `go [module]`, `progress`, etc.)
- [x] Sistema de progresso salvo com `localStorage`
- [x] Barra de progresso global e por módulo
- [x] Checkboxes persistentes por item
- [x] Multi-idioma: 🇧🇷 PT-BR / 🇺🇸 EN
- [x] Botão de reset de progresso
- [x] Contadores animados de estatísticas
- [x] Efeito de digitação automático (typing effect)
- [x] Navegação via terminal (comando `go`)

---

## 📦 Módulos

| # | Módulo | Nível | Tópicos |
|---|--------|-------|---------|
| 01 | 🔰 Fundamentos | Iniciante | TCP/IP, Python, Criptografia, Lab Setup |
| 02 | 🐧 Linux | Iniciante | Filesystem, Bash, SSH, Scripting |
| 03 | ⛓ Networking | Iniciante | OSI, Nmap, Wireshark, Protocols |
| 04 | 🕸 Web Hacking | Intermediário | SQLi, XSS, CSRF, SSRF, LFI, API |
| 05 | 🔍 Recon | Intermediário | OSINT, Subdomains, Google Dorks, Shodan |
| 06 | ⊞ Enumeration | Intermediário | SMB, Web Content, Nuclei, WPScan |
| 07 | 🔬 Burp Suite | Intermediário | Proxy, Repeater, Intruder, Extensions |
| 08 | ⚠ OWASP Top 10 | Intermediário | A01-A10 completo com labs |
| 09 | 💰 Bug Bounty | Avançado | Plataformas, Reports, CVSS, Workflow |
| 10 | ⬆ Privilege Escalation | Avançado | Linux/Windows PrivEsc, PEASS, GTFOBins |
| 11 | ⚔ Red Team | Avançado | C2, Phishing, MITRE ATT&CK, Lateral Movement |
| 12 | 🗂 Active Directory | Avançado | Kerberoasting, BloodHound, DCSync, Mimikatz |
| 13 | 📡 Wireless | Avançado | WPA2, Evil Twin, PMKID, Aircrack-ng |
| 14 | 📝 Wordlists | Intermediário | SecLists, CeWL, CUPP, Hashcat Rules |
| 15 | 🔧 Ferramentas | Todos os níveis | Arsenal completo categorizado |
| 16 | 🧪 Labs & CTFs | Prática | HTB, TryHackMe, PortSwigger, picoCTF |
| 17 | 🏆 Certificações | Referência | eJPT → PNPT → CEH → OSCP + Timeline |
| 18 | ⚙ Projetos Reais | Prática | 6 projetos com código fonte |
| 19 | 📚 Recursos Extras | Referência | Livros, YouTube, Cheatsheets, Comunidades |

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|------------|-----|
| **HTML5** | Estrutura semântica do projeto |
| **CSS3** | Animações, variáveis CSS, Grid, Flexbox |
| **JavaScript (ES6+)** | Interatividade, i18n, localStorage, DOM |
| **Canvas API** | Animação Matrix rain |
| **Google Fonts** | Share Tech Mono, Orbitron, VT323 |
| **LocalStorage** | Persistência de progresso e configurações |

> ⚡ **Zero dependências externas** (exceto Google Fonts). Sem frameworks, sem npm, sem build steps.

---

## 🚀 Instalação

### Opção 1 — Uso direto (sem servidor)

```bash
git clone https://github.com/seu-usuario/hacker-roadmap-br.git
cd hacker-roadmap-br
# Abra index.html no navegador
open index.html  # macOS
xdg-open index.html  # Linux
start index.html  # Windows
```

### Opção 2 — Servidor local (recomendado)

```bash
# Python 3
python3 -m http.server 8080
# Acesse: http://localhost:8080

# Node.js (npx)
npx serve .
# Acesse: http://localhost:3000

# PHP
php -S localhost:8080
```

---

## 🌐 Deploy no GitHub Pages

### Passo a passo completo:

**1. Faça fork ou clone o repositório**
```bash
git clone https://github.com/seu-usuario/hacker-roadmap-br.git
cd hacker-roadmap-br
```

**2. Crie um repositório no GitHub**
```bash
git init
git add .
git commit -m "feat: initial commit - Hacker Roadmap BR"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/hacker-roadmap-br.git
git push -u origin main
```

**3. Ative o GitHub Pages**
- Vá em **Settings** → **Pages**
- Em **Source**, selecione `Deploy from a branch`
- Branch: `main` / Folder: `/ (root)`
- Clique em **Save**

**4. Aguarde 2-5 minutos**

Seu site estará disponível em:
```
https://SEU-USUARIO.github.io/hacker-roadmap-br/
```

### Deploy com GitHub Actions (opcional)

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

---

## 📁 Estrutura do Projeto

```
hacker-roadmap-br/
├── 📄 index.html          # Estrutura HTML principal
├── 🎨 style.css           # Estilos neon/terminal (variáveis CSS)
├── ⚙️  script.js           # Lógica: i18n, progresso, módulos, matrix
├── 🖼️  favicon.svg         # Ícone SVG estilo hacker
├── 📖 README.md           # Este arquivo
└── 📁 docs/               # Screenshots (após deploy)
    ├── screenshot-home.png
    ├── screenshot-module.png
    └── screenshot-terminal.png
```

### Arquitetura JavaScript

```
script.js
├── TRANSLATIONS {}     # Strings em PT-BR e EN
├── MODULES {}          # Dados de todos os 19 módulos
│   └── [moduleKey]
│       ├── title, desc, badge
│       ├── checklist (PT-BR + EN)
│       ├── tools []
│       ├── resources (PT-BR + EN)
│       ├── challenges []
│       └── overview (PT-BR + EN)
├── STATE               # lang, progress, sidebarOpen
├── buildAllModules()   # Gera HTML dinâmico dos módulos
├── navigateTo()        # Navegação entre módulos
├── toggleCheck()       # Checklist + localStorage
├── applyI18n()         # Aplica traduções
├── initMatrix()        # Canvas Matrix rain
├── initTerminal()      # Terminal embutido
└── initParticles()     # Partículas animadas
```

---

## 🗺️ Roadmap Futuro

### v1.1
- [ ] Modo quiz interativo por módulo
- [ ] Sistema de XP e badges
- [ ] Dark/Light mode toggle
- [ ] Export de progresso em PDF

### v1.2
- [ ] Integração com HTB API (mostrar progresso real)
- [ ] Timeline de estudo personalizada
- [ ] Calculadora de horas de estudo

### v2.0
- [ ] Backend com autenticação (Node.js/Supabase)
- [ ] Progresso sincronizado na nuvem
- [ ] Fórum de discussão por módulo
- [ ] Sistema de mentoria

### v3.0
- [ ] App mobile (PWA)
- [ ] Conteúdo em vídeo embutido
- [ ] Laboratórios virtuais integrados
- [ ] Certificado de conclusão

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Veja como ajudar:

### Adicionando conteúdo

1. Fork o repositório
2. Crie uma branch: `git checkout -b feature/novo-modulo`
3. Edite `script.js` — adicione seu módulo em `MODULES {}`
4. Commit: `git commit -m "feat: adiciona módulo de Cloud Security"`
5. Push: `git push origin feature/novo-modulo`
6. Abra um Pull Request

### Estrutura de um novo módulo

```javascript
novo_modulo: {
  icon: '☁️',
  badge: 'ADVANCED',
  badgeClass: 'advanced',
  title: { 'pt-BR': 'CLOUD SECURITY', en: 'CLOUD SECURITY' },
  desc: { 'pt-BR': 'Descrição...', en: 'Description...' },
  checklist: {
    'pt-BR': [
      { text: 'Tópico 1', tag: 'theory' },  // theory, practice, tool, challenge
      { text: 'Tópico 2', tag: 'practice' },
    ],
    en: [...]
  },
  tools: [
    { name: 'Tool Name', desc: 'Description', url: 'https://...', type: 'FREE' }
  ],
  resources: { 'pt-BR': [...], en: [...] },
  challenges: [
    { title: 'Challenge', desc: 'Description', difficulty: 'hard', xp: 300 }
  ],
  overview: { 'pt-BR': `<div>HTML content</div>`, en: `...` }
}
```

### Bugs e sugestões

Abra uma [Issue](https://github.com/seu-usuario/hacker-roadmap-br/issues) com:
- Descrição clara do problema/sugestão
- Passos para reproduzir (se bug)
- Screenshots (se relevante)

---

## ⚠️ Aviso Legal

> Este projeto é para fins **educacionais** e de pesquisa em segurança da informação.
>
> **Nunca** utilize as técnicas descritas em sistemas sem autorização explícita.
> Testes de penetração sem autorização são **crime** em praticamente todos os países.
>
> Os autores não se responsabilizam pelo uso indevido do conteúdo.

---

## 📄 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.

---

## 🙏 Créditos

Inspirado pelos trabalhos de:
- [@ossamayasserr](https://github.com/ossamayasserr) — WebAppPentestRoadmap
- [@Hacking-Notes](https://github.com/Hacking-Notes) — Hacker-Roadmap
- [@sundowndev](https://github.com/sundowndev) — hacker-roadmap

Comunidades que tornam isso possível:
- [HackTheBox](https://hackthebox.com)
- [TryHackMe](https://tryhackme.com)
- [PortSwigger](https://portswigger.net)
- [OWASP](https://owasp.org)

---

<div align="center">

**Feito com ❤️ para a comunidade de segurança brasileira**

`root@hacker:~# ./start_your_journey.sh`

⭐ Se este projeto te ajudou, deixa uma estrela!

</div>
