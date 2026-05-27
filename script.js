/* ================================================
   HACKER ROADMAP BR — script.js
   Full interactivity, modules, i18n, progress
   ================================================ */

'use strict';

// ─────────────────────────────────────
// I18N TRANSLATIONS
// ─────────────────────────────────────
const TRANSLATIONS = {
  'pt-BR': {
    progress: 'Progresso', nav_title: 'MÓDULOS', nav_home: 'Home',
    nav_fundamentos: 'Fundamentos', nav_linux: 'Linux', nav_networking: 'Networking',
    nav_webhacking: 'Web Hacking', nav_recon: 'Recon', nav_enumeration: 'Enumeration',
    nav_burp: 'Burp Suite', nav_owasp: 'OWASP Top 10', nav_bugbounty: 'Bug Bounty',
    nav_privesc: 'Privilege Escalation', nav_redteam: 'Red Team', nav_ad: 'Active Directory',
    nav_wireless: 'Wireless', nav_wordlists: 'Wordlists', nav_ferramentas: 'Ferramentas',
    nav_labs: 'Labs & CTFs', nav_certs: 'Certificações', nav_projetos: 'Projetos Reais',
    nav_recursos: 'Recursos Extras', modules_label: 'Módulos:', reset_btn: '↺ Reset',
    hero_desc: 'O roadmap definitivo para hacking ético e pentest em português.<br/>Do zero ao profissional. Estruturado, prático e atualizado.',
    cta_start: '▶ COMEÇAR AGORA', cta_projects: '⚙ VER PROJETOS',
    stat_modules: 'Módulos', stat_topics: 'Tópicos', stat_tools: 'Ferramentas', stat_projects: 'Projetos',
    roadmap_overview: 'VISÃO GERAL DO ROADMAP', certs_section: 'CERTIFICAÇÕES EM DESTAQUE',
    phase_beginner: 'INICIANTE', phase_intermediate: 'INTERMEDIÁRIO', phase_advanced: 'AVANÇADO', phase_pro: 'PRO',
    cert_ejpt: 'Certificação de entrada ideal para iniciantes em pentest',
    cert_pnpt: 'Pentest prático com relatório profissional real',
    cert_ceh: 'Certificação reconhecida mundialmente em hacking ético',
    cert_oscp: 'O padrão ouro do mercado de pentest',
    tab_overview: 'Visão Geral', tab_checklist: 'Checklist', tab_tools: 'Ferramentas',
    tab_resources: 'Recursos', tab_challenges: 'Desafios', tab_projects: 'Projetos',
  },
  'en': {
    progress: 'Progress', nav_title: 'MODULES', nav_home: 'Home',
    nav_fundamentos: 'Fundamentals', nav_linux: 'Linux', nav_networking: 'Networking',
    nav_webhacking: 'Web Hacking', nav_recon: 'Recon', nav_enumeration: 'Enumeration',
    nav_burp: 'Burp Suite', nav_owasp: 'OWASP Top 10', nav_bugbounty: 'Bug Bounty',
    nav_privesc: 'Privilege Escalation', nav_redteam: 'Red Team', nav_ad: 'Active Directory',
    nav_wireless: 'Wireless', nav_wordlists: 'Wordlists', nav_ferramentas: 'Tools',
    nav_labs: 'Labs & CTFs', nav_certs: 'Certifications', nav_projetos: 'Real Projects',
    nav_recursos: 'Extra Resources', modules_label: 'Modules:', reset_btn: '↺ Reset',
    hero_desc: 'The definitive roadmap for ethical hacking and pentest in English.<br/>From zero to professional. Structured, practical, and updated.',
    cta_start: '▶ START NOW', cta_projects: '⚙ SEE PROJECTS',
    stat_modules: 'Modules', stat_topics: 'Topics', stat_tools: 'Tools', stat_projects: 'Projects',
    roadmap_overview: 'ROADMAP OVERVIEW', certs_section: 'FEATURED CERTIFICATIONS',
    phase_beginner: 'BEGINNER', phase_intermediate: 'INTERMEDIATE', phase_advanced: 'ADVANCED', phase_pro: 'PRO',
    cert_ejpt: 'Entry-level certification ideal for pentest beginners',
    cert_pnpt: 'Practical pentest with a real professional report',
    cert_ceh: 'Globally recognized ethical hacking certification',
    cert_oscp: 'The gold standard of the pentest industry',
    tab_overview: 'Overview', tab_checklist: 'Checklist', tab_tools: 'Tools',
    tab_resources: 'Resources', tab_challenges: 'Challenges', tab_projects: 'Projects',
  }
};

// ─────────────────────────────────────
// MODULE DATA
// ─────────────────────────────────────
const MODULES = {
  fundamentos: {
    icon: '◈', badge: 'BEGINNER', badgeClass: 'beginner',
    title: { 'pt-BR': 'FUNDAMENTOS', en: 'FUNDAMENTALS' },
    desc: {
      'pt-BR': 'Base essencial para qualquer profissional de segurança. Sem essa fundação, o resto não faz sentido.',
      en: 'Essential foundation for any security professional. Without this base, nothing else makes sense.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Entender como funciona a internet (TCP/IP, DNS, HTTP)', tag: 'theory' },
        { text: 'Modelo OSI e TCP/IP na prática', tag: 'theory' },
        { text: 'Como funciona um servidor web', tag: 'theory' },
        { text: 'Programação básica em Python', tag: 'practice' },
        { text: 'Bash scripting básico', tag: 'practice' },
        { text: 'Criptografia: conceitos básicos (hash, simétrico, assimétrico)', tag: 'theory' },
        { text: 'Configurar ambiente virtual com VirtualBox/VMware', tag: 'practice' },
        { text: 'Instalar Kali Linux ou Parrot OS', tag: 'practice' },
        { text: 'Git e GitHub: versionamento de código', tag: 'practice' },
        { text: 'Conceitos de CIA Triad (Confidentiality, Integrity, Availability)', tag: 'theory' },
      ],
      en: [
        { text: 'Understand how the internet works (TCP/IP, DNS, HTTP)', tag: 'theory' },
        { text: 'OSI model and TCP/IP in practice', tag: 'theory' },
        { text: 'How a web server works', tag: 'theory' },
        { text: 'Basic Python programming', tag: 'practice' },
        { text: 'Basic Bash scripting', tag: 'practice' },
        { text: 'Cryptography: basic concepts (hash, symmetric, asymmetric)', tag: 'theory' },
        { text: 'Set up virtual environment with VirtualBox/VMware', tag: 'practice' },
        { text: 'Install Kali Linux or Parrot OS', tag: 'practice' },
        { text: 'Git and GitHub: version control', tag: 'practice' },
        { text: 'CIA Triad concepts (Confidentiality, Integrity, Availability)', tag: 'theory' },
      ]
    },
    tools: [
      { name: 'VirtualBox', desc: 'Virtualização de ambientes de lab', url: 'https://virtualbox.org', type: 'FREE' },
      { name: 'VMware Workstation', desc: 'Virtualização profissional', url: 'https://vmware.com', type: 'PAID' },
      { name: 'Kali Linux', desc: 'Distro para pentest', url: 'https://kali.org', type: 'FREE' },
      { name: 'Parrot OS', desc: 'Distro alternativa para pentest', url: 'https://parrotsec.org', type: 'FREE' },
      { name: 'Python 3', desc: 'Linguagem essencial para automação', url: 'https://python.org', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'Hack The Box Academy - Foundations', url: 'https://academy.hackthebox.com', type: 'Plataforma' },
        { name: 'TryHackMe - Pre-Security Path', url: 'https://tryhackme.com/paths', type: 'Plataforma' },
        { name: 'CS50 Introduction to Computer Science', url: 'https://cs50.harvard.edu', type: 'Curso' },
        { name: 'Cybrary - Introduction to IT & Cybersecurity', url: 'https://cybrary.it', type: 'Curso' },
      ],
      en: [
        { name: 'Hack The Box Academy - Foundations', url: 'https://academy.hackthebox.com', type: 'Platform' },
        { name: 'TryHackMe - Pre-Security Path', url: 'https://tryhackme.com/paths', type: 'Platform' },
        { name: 'CS50 Introduction to Computer Science', url: 'https://cs50.harvard.edu', type: 'Course' },
        { name: 'Cybrary - Introduction to IT & Cybersecurity', url: 'https://cybrary.it', type: 'Course' },
      ]
    },
    challenges: [
      { title: 'Python Port Scanner', desc: 'Crie um scanner de portas simples em Python', difficulty: 'easy', xp: 50 },
      { title: 'Bash Recon Script', desc: 'Script bash que coleta info básica do alvo', difficulty: 'easy', xp: 40 },
      { title: 'Lab VMs Setup', desc: 'Configure 3 VMs em rede isolada para lab', difficulty: 'medium', xp: 80 },
    ],
    overview: {
      'pt-BR': `
        <div class="alert-box alert-info">ℹ️ Este módulo é o ponto de partida. Não pule etapas.</div>
        <div class="cards-grid">
          <div class="info-card"><h4>REDES & PROTOCOLOS</h4><ul>
            <li>TCP/IP Stack</li><li>DNS Resolution</li><li>HTTP/HTTPS</li>
            <li>Portas & Serviços</li><li>Roteamento & NAT</li>
          </ul></div>
          <div class="info-card"><h4>PROGRAMAÇÃO</h4><ul>
            <li>Python 3 Básico</li><li>Bash Scripts</li><li>Regex</li>
            <li>Manipulação de arquivos</li><li>Requests & Sockets</li>
          </ul></div>
          <div class="info-card"><h4>CRIPTOGRAFIA</h4><ul>
            <li>Hash Functions (MD5, SHA)</li><li>AES, RSA</li><li>TLS/SSL</li>
            <li>Base64 Encoding</li><li>PKI Basics</li>
          </ul></div>
          <div class="info-card"><h4>AMBIENTE DE LAB</h4><ul>
            <li>Kali Linux Setup</li><li>VirtualBox Networks</li><li>Snapshots</li>
            <li>Shared Folders</li><li>Network Modes</li>
          </ul></div>
        </div>`,
      en: `
        <div class="alert-box alert-info">ℹ️ This module is the starting point. Don't skip steps.</div>
        <div class="cards-grid">
          <div class="info-card"><h4>NETWORKS & PROTOCOLS</h4><ul>
            <li>TCP/IP Stack</li><li>DNS Resolution</li><li>HTTP/HTTPS</li>
            <li>Ports & Services</li><li>Routing & NAT</li>
          </ul></div>
          <div class="info-card"><h4>PROGRAMMING</h4><ul>
            <li>Python 3 Basics</li><li>Bash Scripts</li><li>Regex</li>
            <li>File Manipulation</li><li>Requests & Sockets</li>
          </ul></div>
          <div class="info-card"><h4>CRYPTOGRAPHY</h4><ul>
            <li>Hash Functions (MD5, SHA)</li><li>AES, RSA</li><li>TLS/SSL</li>
            <li>Base64 Encoding</li><li>PKI Basics</li>
          </ul></div>
          <div class="info-card"><h4>LAB ENVIRONMENT</h4><ul>
            <li>Kali Linux Setup</li><li>VirtualBox Networks</li><li>Snapshots</li>
            <li>Shared Folders</li><li>Network Modes</li>
          </ul></div>
        </div>`
    }
  },

  linux: {
    icon: '🐧', badge: 'BEGINNER', badgeClass: 'beginner',
    title: { 'pt-BR': 'LINUX', en: 'LINUX' },
    desc: {
      'pt-BR': 'Dominar o Linux é obrigatório. Praticamente todas as ferramentas de pentest rodam nele.',
      en: 'Mastering Linux is mandatory. Virtually all pentest tools run on it.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Navegação no filesystem (ls, cd, pwd, find)', tag: 'practice' },
        { text: 'Permissões e ownership (chmod, chown)', tag: 'theory' },
        { text: 'Gerenciamento de processos (ps, kill, top, htop)', tag: 'practice' },
        { text: 'Gerenciamento de pacotes (apt, pip, gem)', tag: 'practice' },
        { text: 'Redirecionamento e pipes (|, >, >>, 2>&1)', tag: 'practice' },
        { text: 'Variáveis de ambiente e .bashrc', tag: 'theory' },
        { text: 'SSH: conexão, chaves, tunneling', tag: 'practice' },
        { text: 'Scripting avançado com bash', tag: 'practice' },
        { text: 'Cron jobs e agendamento', tag: 'practice' },
        { text: 'Análise de logs (/var/log/)', tag: 'practice' },
        { text: 'netstat, ss, ip a, ifconfig', tag: 'tool' },
        { text: 'grep, awk, sed, cut — processamento de texto', tag: 'practice' },
      ],
      en: [
        { text: 'Filesystem navigation (ls, cd, pwd, find)', tag: 'practice' },
        { text: 'Permissions and ownership (chmod, chown)', tag: 'theory' },
        { text: 'Process management (ps, kill, top, htop)', tag: 'practice' },
        { text: 'Package management (apt, pip, gem)', tag: 'practice' },
        { text: 'Redirection and pipes (|, >, >>, 2>&1)', tag: 'practice' },
        { text: 'Environment variables and .bashrc', tag: 'theory' },
        { text: 'SSH: connection, keys, tunneling', tag: 'practice' },
        { text: 'Advanced bash scripting', tag: 'practice' },
        { text: 'Cron jobs and scheduling', tag: 'practice' },
        { text: 'Log analysis (/var/log/)', tag: 'practice' },
        { text: 'netstat, ss, ip a, ifconfig', tag: 'tool' },
        { text: 'grep, awk, sed, cut — text processing', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'tmux', desc: 'Terminal multiplexer essencial', url: 'https://github.com/tmux/tmux', type: 'FREE' },
      { name: 'vim/nvim', desc: 'Editor de texto poderoso', url: 'https://neovim.io', type: 'FREE' },
      { name: 'zsh + oh-my-zsh', desc: 'Shell mais produtivo', url: 'https://ohmyz.sh', type: 'FREE' },
      { name: 'fzf', desc: 'Fuzzy finder para terminal', url: 'https://github.com/junegunn/fzf', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/', type: 'Lab' },
        { name: 'Linux Journey', url: 'https://linuxjourney.com', type: 'Curso' },
        { name: 'The Linux Command Line (livro gratuito)', url: 'https://linuxcommand.org/tlcl.php', type: 'Livro' },
      ],
      en: [
        { name: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/', type: 'Lab' },
        { name: 'Linux Journey', url: 'https://linuxjourney.com', type: 'Course' },
        { name: 'The Linux Command Line (free book)', url: 'https://linuxcommand.org/tlcl.php', type: 'Book' },
      ]
    },
    challenges: [
      { title: 'OverTheWire Bandit 0-10', desc: 'Completar os 10 primeiros níveis do Bandit', difficulty: 'easy', xp: 100 },
      { title: 'Log Analyzer Script', desc: 'Bash script que parseia access.log de Apache', difficulty: 'medium', xp: 120 },
      { title: 'CTF Forensics Challenge', desc: 'Análise de arquivo com strings, xxd, binwalk', difficulty: 'hard', xp: 200 },
    ],
    overview: {
      'pt-BR': `
        <div class="code-block"><span class="cmd">$ whoami</span>
<span class="output">root</span>
<span class="cmd">$ cat /etc/passwd | awk -F: '{print $1}'</span>
<span class="output">root daemon bin sys sync games man lp mail news</span>
<span class="cmd">$ find / -perm -4000 2>/dev/null</span>
<span class="output">/usr/bin/passwd /usr/bin/sudo /usr/bin/pkexec</span></div>
        <div class="cards-grid">
          <div class="info-card"><h4>FILESYSTEM</h4><ul>
            <li>/etc — configurações do sistema</li><li>/var — dados variáveis/logs</li>
            <li>/tmp — arquivos temporários</li><li>/home — usuários</li><li>/root — home do root</li>
          </ul></div>
          <div class="info-card"><h4>COMANDOS ESSENCIAIS</h4><ul>
            <li>find, locate, which, whereis</li><li>grep -r -i -E</li>
            <li>awk '{print $1}' arquivo</li><li>sed 's/old/new/g'</li>
            <li>cut -d: -f1 /etc/passwd</li>
          </ul></div>
        </div>`,
      en: `
        <div class="code-block"><span class="cmd">$ whoami</span>
<span class="output">root</span>
<span class="cmd">$ find / -perm -4000 2>/dev/null</span>
<span class="output">/usr/bin/passwd /usr/bin/sudo /usr/bin/pkexec</span></div>
        <div class="cards-grid">
          <div class="info-card"><h4>FILESYSTEM</h4><ul>
            <li>/etc — system configs</li><li>/var — variable data/logs</li>
            <li>/tmp — temp files</li><li>/home — user homes</li>
          </ul></div>
          <div class="info-card"><h4>KEY COMMANDS</h4><ul>
            <li>find, locate, which</li><li>grep -r -i -E</li>
            <li>awk '{print $1}'</li><li>sed 's/old/new/g'</li>
          </ul></div>
        </div>`
    }
  },

  networking: {
    icon: '⛓', badge: 'BEGINNER', badgeClass: 'beginner',
    title: { 'pt-BR': 'NETWORKING', en: 'NETWORKING' },
    desc: {
      'pt-BR': 'Redes é o sangue do hacking. Entender cada camada é fundamental para explorar vulnerabilidades.',
      en: 'Networking is the lifeblood of hacking. Understanding each layer is key to exploiting vulnerabilities.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Modelo OSI: todas as 7 camadas na prática', tag: 'theory' },
        { text: 'TCP vs UDP: diferenças e quando cada um é usado', tag: 'theory' },
        { text: 'Subnetting e CIDR notation', tag: 'theory' },
        { text: 'ARP, ICMP, DNS deep dive', tag: 'theory' },
        { text: 'Wireshark: captura e análise de pacotes', tag: 'tool' },
        { text: 'Nmap: varreduras completas', tag: 'tool' },
        { text: 'Firewalls: tipos e bypass básico', tag: 'theory' },
        { text: 'VPN e proxy: como funcionam', tag: 'theory' },
        { text: 'Ataques de rede: ARP Poisoning, MITM', tag: 'practice' },
      ],
      en: [
        { text: 'OSI Model: all 7 layers in practice', tag: 'theory' },
        { text: 'TCP vs UDP: differences and use cases', tag: 'theory' },
        { text: 'Subnetting and CIDR notation', tag: 'theory' },
        { text: 'ARP, ICMP, DNS deep dive', tag: 'theory' },
        { text: 'Wireshark: packet capture and analysis', tag: 'tool' },
        { text: 'Nmap: full scans', tag: 'tool' },
        { text: 'Firewalls: types and basic bypass', tag: 'theory' },
        { text: 'VPN and proxy: how they work', tag: 'theory' },
        { text: 'Network attacks: ARP Poisoning, MITM', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'Nmap', desc: 'O scanner de portas essencial', url: 'https://nmap.org', type: 'FREE' },
      { name: 'Wireshark', desc: 'Análise de pacotes de rede', url: 'https://wireshark.org', type: 'FREE' },
      { name: 'Netcat (nc)', desc: 'Canivete suíço da rede', url: 'https://netcat.sourceforge.net', type: 'FREE' },
      { name: 'Masscan', desc: 'Scanner de portas ultrarrápido', url: 'https://github.com/robertdavidgraham/masscan', type: 'FREE' },
      { name: 'tcpdump', desc: 'Captura de pacotes via CLI', url: 'https://tcpdump.org', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'Professor Messer - CompTIA Network+', url: 'https://professormesser.com', type: 'Curso' },
        { name: 'TryHackMe - Pre-Security (Networking)', url: 'https://tryhackme.com', type: 'Lab' },
        { name: 'Practical Packet Analysis (livro)', url: 'https://nostarch.com/packetanalysis3', type: 'Livro' },
      ],
      en: [
        { name: 'Professor Messer - CompTIA Network+', url: 'https://professormesser.com', type: 'Course' },
        { name: 'TryHackMe - Pre-Security (Networking)', url: 'https://tryhackme.com', type: 'Lab' },
        { name: 'Practical Packet Analysis (book)', url: 'https://nostarch.com/packetanalysis3', type: 'Book' },
      ]
    },
    challenges: [
      { title: 'Nmap Full Scan', desc: 'Varredura completa de uma VM no seu lab', difficulty: 'easy', xp: 60 },
      { title: 'MITM com Bettercap', desc: 'Interceptar tráfego HTTP em rede local', difficulty: 'medium', xp: 150 },
      { title: 'Wireshark PCAP Analysis', desc: 'Analisar PCAP e extrair credenciais', difficulty: 'hard', xp: 220 },
    ],
    overview: {
      'pt-BR': `
        <div class="code-block"><span class="cmd">$ nmap -sV -sC -p- -T4 192.168.1.1</span>
<span class="output">PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 8.2
80/tcp open  http    Apache httpd 2.4.46
443/tcp open ssl/https</span></div>
        <div class="cards-grid">
          <div class="info-card"><h4>NMAP FLAGS</h4><ul>
            <li>-sS — SYN Scan (stealth)</li><li>-sV — Version detection</li>
            <li>-sC — Default scripts</li><li>-p- — All ports</li><li>-T4 — Timing aggressive</li>
            <li>-O — OS detection</li><li>-oN file — Save output</li>
          </ul></div>
          <div class="info-card"><h4>PROTOCOLOS COMUNS</h4><ul>
            <li>HTTP/S: 80, 443</li><li>SSH: 22</li>
            <li>FTP: 21</li><li>SMB: 445</li>
            <li>RDP: 3389</li><li>MySQL: 3306</li>
          </ul></div>
        </div>`,
      en: `
        <div class="code-block"><span class="cmd">$ nmap -sV -sC -p- -T4 192.168.1.1</span>
<span class="output">PORT   STATE SERVICE VERSION
22/tcp open  ssh     OpenSSH 8.2
80/tcp open  http    Apache httpd 2.4.46</span></div>`
    }
  },

  webhacking: {
    icon: '🕸', badge: 'INTERMEDIATE', badgeClass: 'intermediate',
    title: { 'pt-BR': 'WEB HACKING', en: 'WEB HACKING' },
    desc: {
      'pt-BR': 'O campo mais vasto do pentest. Vulnerabilidades web são as mais comuns e lucrativas no bug bounty.',
      en: 'The broadest field in pentest. Web vulnerabilities are the most common and lucrative in bug bounty.'
    },
    checklist: {
      'pt-BR': [
        { text: 'HTTP: métodos, headers, cookies, sessions', tag: 'theory' },
        { text: 'SQL Injection — manual e com sqlmap', tag: 'practice' },
        { text: 'XSS: Reflected, Stored, DOM', tag: 'practice' },
        { text: 'CSRF: exploração e mitigações', tag: 'practice' },
        { text: 'SSRF: Server-Side Request Forgery', tag: 'practice' },
        { text: 'XXE: XML External Entity', tag: 'practice' },
        { text: 'Path Traversal / LFI / RFI', tag: 'practice' },
        { text: 'Command Injection', tag: 'practice' },
        { text: 'IDOR: Insecure Direct Object Reference', tag: 'practice' },
        { text: 'Authentication bypasses', tag: 'practice' },
        { text: 'JWT vulnerabilities', tag: 'practice' },
        { text: 'GraphQL security testing', tag: 'practice' },
        { text: 'API Security Testing', tag: 'practice' },
      ],
      en: [
        { text: 'HTTP: methods, headers, cookies, sessions', tag: 'theory' },
        { text: 'SQL Injection — manual and with sqlmap', tag: 'practice' },
        { text: 'XSS: Reflected, Stored, DOM', tag: 'practice' },
        { text: 'CSRF: exploitation and mitigations', tag: 'practice' },
        { text: 'SSRF: Server-Side Request Forgery', tag: 'practice' },
        { text: 'XXE: XML External Entity', tag: 'practice' },
        { text: 'Path Traversal / LFI / RFI', tag: 'practice' },
        { text: 'Command Injection', tag: 'practice' },
        { text: 'IDOR: Insecure Direct Object Reference', tag: 'practice' },
        { text: 'Authentication bypasses', tag: 'practice' },
        { text: 'JWT vulnerabilities', tag: 'practice' },
        { text: 'API Security Testing', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'Burp Suite', desc: 'Plataforma de teste web indispensável', url: 'https://portswigger.net/burp', type: 'FREE/PRO' },
      { name: 'SQLMap', desc: 'Automação de SQL Injection', url: 'https://sqlmap.org', type: 'FREE' },
      { name: 'OWASP ZAP', desc: 'Scanner de vulnerabilidades web', url: 'https://zaproxy.org', type: 'FREE' },
      { name: 'Nikto', desc: 'Scanner de servidores web', url: 'https://github.com/sullo/nikto', type: 'FREE' },
      { name: 'Gobuster / Dirb', desc: 'Directory brute-force', url: 'https://github.com/OJ/gobuster', type: 'FREE' },
      { name: 'ffuf', desc: 'Web fuzzer rápido', url: 'https://github.com/ffuf/ffuf', type: 'FREE' },
      { name: 'wfuzz', desc: 'Fuzzer para web apps', url: 'https://github.com/xmendez/wfuzz', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', type: 'Gratuito' },
        { name: 'HackTheBox Web Challenges', url: 'https://app.hackthebox.com/challenges', type: 'Lab' },
        { name: 'DVWA — Damn Vulnerable Web Application', url: 'https://github.com/digininja/DVWA', type: 'Lab' },
        { name: 'The Web Application Hacker\'s Handbook', url: '#', type: 'Livro' },
      ],
      en: [
        { name: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security', type: 'Free' },
        { name: 'HackTheBox Web Challenges', url: 'https://app.hackthebox.com/challenges', type: 'Lab' },
        { name: 'DVWA — Damn Vulnerable Web Application', url: 'https://github.com/digininja/DVWA', type: 'Lab' },
        { name: 'The Web Application Hacker\'s Handbook', url: '#', type: 'Book' },
      ]
    },
    challenges: [
      { title: 'DVWA Full Pwn', desc: 'Explorar todas as vulns do DVWA no nível HIGH', difficulty: 'medium', xp: 300 },
      { title: 'SQLi to RCE', desc: 'SQL Injection → leitura de arquivos → webshell', difficulty: 'hard', xp: 400 },
      { title: 'XSS + Cookie Theft', desc: 'XSS stored com roubo de cookie de sessão', difficulty: 'medium', xp: 250 },
      { title: 'JWT Forge', desc: 'Forjar token JWT com alg:none', difficulty: 'hard', xp: 350 },
    ],
    overview: {
      'pt-BR': `
        <div class="alert-box alert-warn">⚠️ Sempre teste apenas em ambientes autorizados ou labs dedicados.</div>
        <div class="code-block"><span class="comment"># SQLi básica</span>
<span class="cmd">' OR 1=1-- -</span>
<span class="cmd">' UNION SELECT 1,2,3-- -</span>
<span class="comment"># XSS básico</span>
<span class="cmd">&lt;script&gt;alert(1)&lt;/script&gt;</span>
<span class="cmd">&lt;img src=x onerror=alert(document.cookie)&gt;</span>
<span class="comment"># LFI</span>
<span class="cmd">?file=../../../../etc/passwd</span></div>
        <div class="cards-grid">
          <div class="info-card"><h4>HTTP METHODS</h4><ul>
            <li>GET — buscar recurso</li><li>POST — enviar dados</li>
            <li>PUT — criar/substituir</li><li>PATCH — modificar parcial</li>
            <li>DELETE — remover</li><li>OPTIONS — ver métodos</li>
          </ul></div>
          <div class="info-card"><h4>STATUS CODES</h4><ul>
            <li>200 OK</li><li>301/302 Redirect</li>
            <li>401 Unauthorized</li><li>403 Forbidden</li>
            <li>404 Not Found</li><li>500 Server Error</li>
          </ul></div>
        </div>`,
      en: `
        <div class="alert-box alert-warn">⚠️ Always test only in authorized environments or dedicated labs.</div>
        <div class="code-block"><span class="comment"># Basic SQLi</span>
<span class="cmd">' OR 1=1-- -</span>
<span class="cmd">' UNION SELECT 1,2,3-- -</span>
<span class="comment"># Basic XSS</span>
<span class="cmd">&lt;script&gt;alert(1)&lt;/script&gt;</span></div>`
    }
  },

  recon: {
    icon: '◎', badge: 'INTERMEDIATE', badgeClass: 'intermediate',
    title: { 'pt-BR': 'RECONHECIMENTO', en: 'RECONNAISSANCE' },
    desc: {
      'pt-BR': 'Recon é 80% do trabalho. Quanto mais informação você coleta, mais vetores de ataque você encontra.',
      en: 'Recon is 80% of the work. The more information you gather, the more attack vectors you find.'
    },
    checklist: {
      'pt-BR': [
        { text: 'OSINT: coleta de informações passiva', tag: 'theory' },
        { text: 'Enumeração de subdomínios (amass, subfinder)', tag: 'tool' },
        { text: 'Google Dorks avançados', tag: 'practice' },
        { text: 'Shodan, Censys, ZoomEye', tag: 'tool' },
        { text: 'Wayback Machine e URLs históricas', tag: 'practice' },
        { text: 'Análise de DNS (dig, dnsx, dnsenum)', tag: 'tool' },
        { text: 'Certificate Transparency (crt.sh)', tag: 'practice' },
        { text: 'GitHub Dorking para informações expostas', tag: 'practice' },
        { text: 'theHarvester para emails e IPs', tag: 'tool' },
        { text: 'ASN e range de IPs da empresa', tag: 'practice' },
      ],
      en: [
        { text: 'OSINT: passive information gathering', tag: 'theory' },
        { text: 'Subdomain enumeration (amass, subfinder)', tag: 'tool' },
        { text: 'Advanced Google Dorks', tag: 'practice' },
        { text: 'Shodan, Censys, ZoomEye', tag: 'tool' },
        { text: 'Wayback Machine and historical URLs', tag: 'practice' },
        { text: 'DNS analysis (dig, dnsx, dnsenum)', tag: 'tool' },
        { text: 'Certificate Transparency (crt.sh)', tag: 'practice' },
        { text: 'GitHub Dorking for exposed information', tag: 'practice' },
        { text: 'theHarvester for emails and IPs', tag: 'tool' },
        { text: 'ASN and company IP ranges', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'Amass', desc: 'Enumeração de subdomínios completa', url: 'https://github.com/owasp-amass/amass', type: 'FREE' },
      { name: 'Subfinder', desc: 'Subdomain discovery rápido', url: 'https://github.com/projectdiscovery/subfinder', type: 'FREE' },
      { name: 'theHarvester', desc: 'OSINT de emails e IPs', url: 'https://github.com/laramies/theHarvester', type: 'FREE' },
      { name: 'Shodan CLI', desc: 'API do Shodan via terminal', url: 'https://shodan.io', type: 'FREE/PAID' },
      { name: 'httpx', desc: 'Verificador de hosts HTTP ativos', url: 'https://github.com/projectdiscovery/httpx', type: 'FREE' },
      { name: 'gau', desc: 'URLs da Wayback Machine', url: 'https://github.com/lc/gau', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'Bug Bounty Bootcamp - Recon Chapter', url: 'https://nostarch.com/bug-bounty-bootcamp', type: 'Livro' },
        { name: 'NahamSec - Recon Course', url: 'https://youtube.com/@NahamSec', type: 'YouTube' },
        { name: 'OSINT Framework', url: 'https://osintframework.com', type: 'Ferramenta' },
      ],
      en: [
        { name: 'Bug Bounty Bootcamp - Recon Chapter', url: 'https://nostarch.com/bug-bounty-bootcamp', type: 'Book' },
        { name: 'NahamSec - Recon Course', url: 'https://youtube.com/@NahamSec', type: 'YouTube' },
        { name: 'OSINT Framework', url: 'https://osintframework.com', type: 'Tool' },
      ]
    },
    challenges: [
      { title: 'Subdomain Takeover Hunt', desc: 'Encontrar subdomínio vulnerável a takeover', difficulty: 'hard', xp: 350 },
      { title: 'Google Dorking Challenge', desc: '10 dorks para encontrar painéis admin expostos', difficulty: 'medium', xp: 200 },
      { title: 'Full Recon Workflow', desc: 'Recon completo de um domínio alvo em 1 hora', difficulty: 'expert', xp: 500 },
    ],
    overview: {
      'pt-BR': `
        <div class="recon-flow">
          <div class="recon-step">Passivo (OSINT)</div><div class="recon-arrow">→</div>
          <div class="recon-step">Subdomínios</div><div class="recon-arrow">→</div>
          <div class="recon-step">DNS / IPs</div><div class="recon-arrow">→</div>
          <div class="recon-step">URLs / Endpoints</div><div class="recon-arrow">→</div>
          <div class="recon-step">Tecnologias</div><div class="recon-arrow">→</div>
          <div class="recon-step">Vulnerabilidades</div>
        </div>
        <div class="code-block"><span class="comment"># Enumeração de subdomínios</span>
<span class="cmd">subfinder -d target.com -o subs.txt</span>
<span class="cmd">amass enum -d target.com -o amass.txt</span>
<span class="cmd">cat subs.txt | httpx -o alive.txt</span>
<span class="comment"># Google Dorks</span>
<span class="flag">site:target.com ext:php inurl:admin</span>
<span class="flag">site:target.com filetype:env</span>
<span class="flag">"target.com" "password" site:github.com</span></div>`,
      en: `
        <div class="code-block"><span class="comment"># Subdomain enumeration</span>
<span class="cmd">subfinder -d target.com -o subs.txt</span>
<span class="cmd">cat subs.txt | httpx -o alive.txt</span></div>`
    }
  },

  enumeration: {
    icon: '⊞', badge: 'INTERMEDIATE', badgeClass: 'intermediate',
    title: { 'pt-BR': 'ENUMERATION', en: 'ENUMERATION' },
    desc: {
      'pt-BR': 'Enumerar profundamente cada serviço encontrado para maximizar superfície de ataque.',
      en: 'Deeply enumerate each discovered service to maximize the attack surface.'
    },
    checklist: {
      'pt-BR': [
        { text: 'SMB Enumeration (enum4linux, smbclient)', tag: 'tool' },
        { text: 'LDAP Enumeration', tag: 'tool' },
        { text: 'SNMP Enumeration (snmpwalk)', tag: 'tool' },
        { text: 'FTP Enumeration e anonymous login', tag: 'practice' },
        { text: 'Web Content Discovery (gobuster, feroxbuster)', tag: 'tool' },
        { text: 'WordPress: WPScan', tag: 'tool' },
        { text: 'Email Enumeration (SMTP VRFY)', tag: 'practice' },
        { text: 'NFS Shares enumeration', tag: 'practice' },
        { text: 'Banner Grabbing', tag: 'practice' },
        { text: 'Nuclei: template-based scanning', tag: 'tool' },
      ],
      en: [
        { text: 'SMB Enumeration (enum4linux, smbclient)', tag: 'tool' },
        { text: 'LDAP Enumeration', tag: 'tool' },
        { text: 'SNMP Enumeration (snmpwalk)', tag: 'tool' },
        { text: 'FTP Enumeration and anonymous login', tag: 'practice' },
        { text: 'Web Content Discovery (gobuster, feroxbuster)', tag: 'tool' },
        { text: 'WordPress: WPScan', tag: 'tool' },
        { text: 'Email Enumeration (SMTP VRFY)', tag: 'practice' },
        { text: 'Banner Grabbing', tag: 'practice' },
        { text: 'Nuclei: template-based scanning', tag: 'tool' },
      ]
    },
    tools: [
      { name: 'Gobuster', desc: 'Directory and DNS brute-force', url: 'https://github.com/OJ/gobuster', type: 'FREE' },
      { name: 'Feroxbuster', desc: 'Brute-force recursivo', url: 'https://github.com/epi052/feroxbuster', type: 'FREE' },
      { name: 'enum4linux-ng', desc: 'SMB/SAMBA enumeration', url: 'https://github.com/cddmp/enum4linux-ng', type: 'FREE' },
      { name: 'Nuclei', desc: 'Vulnerability scanner com templates', url: 'https://github.com/projectdiscovery/nuclei', type: 'FREE' },
      { name: 'WPScan', desc: 'WordPress vulnerability scanner', url: 'https://wpscan.com', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'HackTricks - Enumeration', url: 'https://book.hacktricks.xyz', type: 'Referência' },
        { name: 'PentestMonkey Cheat Sheets', url: 'https://pentestmonkey.net/cheat-sheet', type: 'Cheatsheet' },
      ],
      en: [
        { name: 'HackTricks - Enumeration', url: 'https://book.hacktricks.xyz', type: 'Reference' },
        { name: 'PentestMonkey Cheat Sheets', url: 'https://pentestmonkey.net/cheat-sheet', type: 'Cheatsheet' },
      ]
    },
    challenges: [
      { title: 'SMB Full Enum', desc: 'Enumerar shares, usuários e políticas via SMB', difficulty: 'medium', xp: 180 },
      { title: 'Web Discovery Race', desc: 'Encontrar diretórios hidden em menos de 5min', difficulty: 'easy', xp: 100 },
    ],
    overview: {
      'pt-BR': `
        <div class="code-block"><span class="comment"># Web directory brute-force</span>
<span class="cmd">gobuster dir -u http://target.com -w /usr/share/wordlists/dirbuster/medium.txt</span>
<span class="comment"># SMB</span>
<span class="cmd">enum4linux-ng -A 192.168.1.100</span>
<span class="cmd">smbclient -L //192.168.1.100 -N</span>
<span class="comment"># Nuclei scan</span>
<span class="cmd">nuclei -u https://target.com -t cves/ -t exposures/</span></div>`,
      en: `<div class="code-block"><span class="cmd">gobuster dir -u http://target.com -w wordlist.txt</span>
<span class="cmd">nuclei -u https://target.com -t cves/</span></div>`
    }
  },

  burpsuite: {
    icon: '🔬', badge: 'INTERMEDIATE', badgeClass: 'intermediate',
    title: { 'pt-BR': 'BURP SUITE', en: 'BURP SUITE' },
    desc: {
      'pt-BR': 'A ferramenta mais importante no arsenal de um web pentester. Dominar o Burp é essencial.',
      en: 'The most important tool in a web pentester\'s arsenal. Mastering Burp is essential.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Configurar proxy no browser', tag: 'practice' },
        { text: 'Proxy: interceptar e modificar requisições', tag: 'practice' },
        { text: 'Repeater: repetir e modificar requests', tag: 'practice' },
        { text: 'Intruder: brute-force e fuzzing', tag: 'practice' },
        { text: 'Scanner: Active e Passive scanning', tag: 'tool' },
        { text: 'Decoder: encode/decode de payloads', tag: 'practice' },
        { text: 'Comparer: diff entre responses', tag: 'practice' },
        { text: 'Macros e session handling', tag: 'practice' },
        { text: 'Extensions: Active Scan++, Autorize, Logger++', tag: 'tool' },
        { text: 'Burp Collaborator: SSRF e out-of-band', tag: 'practice' },
      ],
      en: [
        { text: 'Configure proxy in browser', tag: 'practice' },
        { text: 'Proxy: intercept and modify requests', tag: 'practice' },
        { text: 'Repeater: repeat and modify requests', tag: 'practice' },
        { text: 'Intruder: brute-force and fuzzing', tag: 'practice' },
        { text: 'Scanner: Active and Passive scanning', tag: 'tool' },
        { text: 'Decoder: encode/decode payloads', tag: 'practice' },
        { text: 'Comparer: diff between responses', tag: 'practice' },
        { text: 'Macros and session handling', tag: 'practice' },
        { text: 'Extensions: Active Scan++, Autorize, Logger++', tag: 'tool' },
        { text: 'Burp Collaborator: SSRF and out-of-band', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'Burp Suite Community', desc: 'Versão gratuita do Burp', url: 'https://portswigger.net/burp/communitydownload', type: 'FREE' },
      { name: 'Burp Suite Pro', desc: 'Versão profissional completa', url: 'https://portswigger.net/burp/pro', type: 'PAID' },
      { name: 'Autorize (extension)', desc: 'Testa authorization issues automaticamente', url: 'https://github.com/PortSwigger/autorize', type: 'FREE' },
      { name: 'CSRF Scanner', desc: 'Scanner de CSRF no Burp', url: 'https://portswigger.net/bappstore', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'PortSwigger Learning Path - Burp Suite', url: 'https://portswigger.net/web-security/getting-started', type: 'Oficial' },
        { name: 'Hack The Box Academy - Using Web Proxies', url: 'https://academy.hackthebox.com', type: 'Curso' },
      ],
      en: [
        { name: 'PortSwigger Learning Path - Burp Suite', url: 'https://portswigger.net/web-security/getting-started', type: 'Official' },
        { name: 'Hack The Box Academy - Using Web Proxies', url: 'https://academy.hackthebox.com', type: 'Course' },
      ]
    },
    challenges: [
      { title: 'Intruder Brute-Force Login', desc: 'Brute-force login com wordlist personalizada', difficulty: 'easy', xp: 100 },
      { title: 'Repeater SQLi', desc: 'Explorar SQL Injection via Repeater', difficulty: 'medium', xp: 200 },
      { title: 'Macro Session Auth', desc: 'Configurar macro para bypasses de autenticação', difficulty: 'hard', xp: 300 },
    ],
    overview: {
      'pt-BR': `
        <div class="cards-grid">
          <div class="info-card"><h4>MÓDULOS PRINCIPAIS</h4><ul>
            <li>🔁 Proxy — Interceptação</li><li>🔄 Repeater — Replay</li>
            <li>🎯 Intruder — Fuzzing</li><li>🔍 Scanner — Automático</li>
            <li>📝 Decoder — Encode/Decode</li><li>🔀 Comparer — Diff</li>
          </ul></div>
          <div class="info-card"><h4>EXTENSÕES ESSENCIAIS</h4><ul>
            <li>Active Scan++</li><li>Autorize</li>
            <li>Logger++</li><li>Param Miner</li>
            <li>JSON Web Tokens</li><li>Turbo Intruder</li>
          </ul></div>
        </div>`,
      en: `<div class="cards-grid">
          <div class="info-card"><h4>MAIN MODULES</h4><ul>
            <li>🔁 Proxy</li><li>🔄 Repeater</li>
            <li>🎯 Intruder</li><li>🔍 Scanner</li>
          </ul></div></div>`
    }
  },

  owasp: {
    icon: '⚠', badge: 'INTERMEDIATE', badgeClass: 'intermediate',
    title: { 'pt-BR': 'OWASP TOP 10', en: 'OWASP TOP 10' },
    desc: {
      'pt-BR': 'As 10 vulnerabilidades mais críticas em aplicações web. A bíblia do web security.',
      en: 'The 10 most critical web application security vulnerabilities. The bible of web security.'
    },
    checklist: {
      'pt-BR': [
        { text: 'A01: Broken Access Control — explorar IDOR e privilege escalation', tag: 'practice' },
        { text: 'A02: Cryptographic Failures — identificar dados sensíveis expostos', tag: 'practice' },
        { text: 'A03: Injection — SQL, NoSQL, Command, LDAP', tag: 'practice' },
        { text: 'A04: Insecure Design — threat modeling básico', tag: 'theory' },
        { text: 'A05: Security Misconfiguration — default credentials, exposed admin', tag: 'practice' },
        { text: 'A06: Vulnerable & Outdated Components', tag: 'practice' },
        { text: 'A07: Identification & Authentication Failures', tag: 'practice' },
        { text: 'A08: Software & Data Integrity Failures', tag: 'theory' },
        { text: 'A09: Security Logging & Monitoring Failures', tag: 'theory' },
        { text: 'A10: Server-Side Request Forgery (SSRF)', tag: 'practice' },
      ],
      en: [
        { text: 'A01: Broken Access Control — exploit IDOR and privilege escalation', tag: 'practice' },
        { text: 'A02: Cryptographic Failures — identify exposed sensitive data', tag: 'practice' },
        { text: 'A03: Injection — SQL, NoSQL, Command, LDAP', tag: 'practice' },
        { text: 'A04: Insecure Design — basic threat modeling', tag: 'theory' },
        { text: 'A05: Security Misconfiguration — default credentials, exposed admin', tag: 'practice' },
        { text: 'A06: Vulnerable & Outdated Components', tag: 'practice' },
        { text: 'A07: Identification & Authentication Failures', tag: 'practice' },
        { text: 'A08: Software & Data Integrity Failures', tag: 'theory' },
        { text: 'A09: Security Logging & Monitoring Failures', tag: 'theory' },
        { text: 'A10: Server-Side Request Forgery (SSRF)', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'OWASP ZAP', desc: 'Scanner focado no OWASP Top 10', url: 'https://zaproxy.org', type: 'FREE' },
      { name: 'WebGoat', desc: 'App vulnerável para praticar OWASP', url: 'https://owasp.org/www-project-webgoat/', type: 'FREE' },
      { name: 'Juice Shop', desc: 'App vulnerável moderna da OWASP', url: 'https://owasp.org/www-project-juice-shop/', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'OWASP Top 10 Oficial', url: 'https://owasp.org/Top10', type: 'Oficial' },
        { name: 'PortSwigger Academy - OWASP Labs', url: 'https://portswigger.net/web-security', type: 'Labs' },
        { name: 'OWASP Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', type: 'Guia' },
      ],
      en: [
        { name: 'OWASP Top 10 Official', url: 'https://owasp.org/Top10', type: 'Official' },
        { name: 'PortSwigger Academy - OWASP Labs', url: 'https://portswigger.net/web-security', type: 'Labs' },
        { name: 'OWASP Testing Guide', url: 'https://owasp.org/www-project-web-security-testing-guide/', type: 'Guide' },
      ]
    },
    challenges: [
      { title: 'Juice Shop Full Clear', desc: 'Resolver todos os desafios do OWASP Juice Shop', difficulty: 'expert', xp: 600 },
      { title: 'WebGoat All Modules', desc: 'Completar todos os módulos do WebGoat', difficulty: 'hard', xp: 400 },
    ],
    overview: {
      'pt-BR': `
        <div class="owasp-grid">
          <div class="owasp-card"><div class="owasp-num">A01</div><div class="owasp-title">Broken Access Control</div><div class="owasp-desc">IDOR, força bruta de parâmetros, missing auth checks</div></div>
          <div class="owasp-card"><div class="owasp-num">A02</div><div class="owasp-title">Cryptographic Failures</div><div class="owasp-desc">Dados sensíveis em plain text, hashes fracos</div></div>
          <div class="owasp-card"><div class="owasp-num">A03</div><div class="owasp-title">Injection</div><div class="owasp-desc">SQLi, XSS, Command Injection, LDAP Injection</div></div>
          <div class="owasp-card"><div class="owasp-num">A04</div><div class="owasp-title">Insecure Design</div><div class="owasp-desc">Ausência de threat modeling e design patterns seguros</div></div>
          <div class="owasp-card"><div class="owasp-num">A05</div><div class="owasp-title">Security Misconfiguration</div><div class="owasp-desc">Defaults, verbose errors, unnecessary features ativas</div></div>
          <div class="owasp-card"><div class="owasp-num">A06</div><div class="owasp-title">Outdated Components</div><div class="owasp-desc">Libs desatualizadas com CVEs conhecidos</div></div>
          <div class="owasp-card"><div class="owasp-num">A07</div><div class="owasp-title">Auth Failures</div><div class="owasp-desc">Session fixation, weak passwords, MFA bypass</div></div>
          <div class="owasp-card"><div class="owasp-num">A08</div><div class="owasp-title">Integrity Failures</div><div class="owasp-desc">Insecure deserialization, CI/CD pipeline attacks</div></div>
          <div class="owasp-card"><div class="owasp-num">A09</div><div class="owasp-title">Logging Failures</div><div class="owasp-desc">Falta de logs, alertas e monitoramento</div></div>
          <div class="owasp-card"><div class="owasp-num">A10</div><div class="owasp-title">SSRF</div><div class="owasp-desc">Requisições do server para infraestrutura interna</div></div>
        </div>`,
      en: `<div class="owasp-grid">
          <div class="owasp-card"><div class="owasp-num">A01</div><div class="owasp-title">Broken Access Control</div><div class="owasp-desc">IDOR, parameter brute force, missing auth checks</div></div>
          <div class="owasp-card"><div class="owasp-num">A03</div><div class="owasp-title">Injection</div><div class="owasp-desc">SQLi, XSS, Command Injection</div></div>
          <div class="owasp-card"><div class="owasp-num">A10</div><div class="owasp-title">SSRF</div><div class="owasp-desc">Server requests to internal infrastructure</div></div>
        </div>`
    }
  },

  bugbounty: {
    icon: '💰', badge: 'ADVANCED', badgeClass: 'advanced',
    title: { 'pt-BR': 'BUG BOUNTY', en: 'BUG BOUNTY' },
    desc: {
      'pt-BR': 'Transforme seu conhecimento em renda real. Bug bounty é a carreira mais lucrativa em segurança.',
      en: 'Turn your knowledge into real income. Bug bounty is the most lucrative career in security.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Escolher plataforma: HackerOne, Bugcrowd, Intigriti', tag: 'practice' },
        { text: 'Ler scope e regras do programa cuidadosamente', tag: 'theory' },
        { text: 'Metodologia: recon → enum → exploit → report', tag: 'practice' },
        { text: 'Escrever relatório profissional (título, impacto, steps, PoC)', tag: 'practice' },
        { text: 'CVSS scoring: calcular severidade', tag: 'theory' },
        { text: 'Disclosure responsável', tag: 'theory' },
        { text: 'Primeiro P1: reportar vulnerabilidade crítica', tag: 'challenge' },
        { text: 'Monitorar novos targets: Chaos, BBRF', tag: 'tool' },
        { text: 'Automatização do workflow com bash/python', tag: 'practice' },
        { text: 'Duplicados: como lidar e evitar', tag: 'theory' },
      ],
      en: [
        { text: 'Choose platform: HackerOne, Bugcrowd, Intigriti', tag: 'practice' },
        { text: 'Read program scope and rules carefully', tag: 'theory' },
        { text: 'Methodology: recon → enum → exploit → report', tag: 'practice' },
        { text: 'Write professional report (title, impact, steps, PoC)', tag: 'practice' },
        { text: 'CVSS scoring: calculate severity', tag: 'theory' },
        { text: 'Responsible disclosure', tag: 'theory' },
        { text: 'First P1: report a critical vulnerability', tag: 'challenge' },
        { text: 'Monitor new targets: Chaos, BBRF', tag: 'tool' },
        { text: 'Automate workflow with bash/python', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'HackerOne', desc: 'Maior plataforma de bug bounty', url: 'https://hackerone.com', type: 'PLATFORM' },
      { name: 'Bugcrowd', desc: 'Plataforma líder de bug bounty', url: 'https://bugcrowd.com', type: 'PLATFORM' },
      { name: 'Intigriti', desc: 'Bug bounty europeu em crescimento', url: 'https://intigriti.com', type: 'PLATFORM' },
      { name: 'YesWeHack', desc: 'Plataforma francesa de bug bounty', url: 'https://yeswehack.com', type: 'PLATFORM' },
      { name: 'chaos.projectdiscovery.io', desc: 'Targets de bug bounty atualizados', url: 'https://chaos.projectdiscovery.io', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'Bug Bounty Bootcamp (livro)', url: 'https://nostarch.com/bug-bounty-bootcamp', type: 'Livro' },
        { name: 'HackerOne Hacktivity', desc: 'Reports públicos reais', url: 'https://hackerone.com/hacktivity', type: 'Referência' },
        { name: 'The Bug Hunter\'s Methodology (Jason Haddix)', url: 'https://youtube.com', type: 'YouTube' },
      ],
      en: [
        { name: 'Bug Bounty Bootcamp (book)', url: 'https://nostarch.com/bug-bounty-bootcamp', type: 'Book' },
        { name: 'HackerOne Hacktivity', url: 'https://hackerone.com/hacktivity', type: 'Reference' },
        { name: 'The Bug Hunter\'s Methodology (Jason Haddix)', url: 'https://youtube.com', type: 'YouTube' },
      ]
    },
    challenges: [
      { title: 'Primeiro Report', desc: 'Enviar o primeiro relatório de bug bounty', difficulty: 'medium', xp: 500 },
      { title: 'Workflow Automation', desc: 'Script de recon automático para bug bounty', difficulty: 'hard', xp: 400 },
    ],
    overview: {
      'pt-BR': `
        <div class="alert-box alert-success">💰 Hunters top ganham $50k-$500k/ano. O caminho é real.</div>
        <div class="cards-grid">
          <div class="info-card"><h4>REPORT TEMPLATE</h4><ul>
            <li>📌 Título descritivo</li><li>⚡ Severidade (CVSS)</li>
            <li>🎯 Endpoint afetado</li><li>📋 Steps to reproduce</li>
            <li>💥 Prova de conceito (PoC)</li><li>📊 Impacto</li>
            <li>🔧 Recomendação de fix</li>
          </ul></div>
          <div class="info-card"><h4>CVSS SCORES</h4><ul>
            <li>🔴 Critical: 9.0-10.0</li><li>🟠 High: 7.0-8.9</li>
            <li>🟡 Medium: 4.0-6.9</li><li>🟢 Low: 0.1-3.9</li>
            <li>⚪ Info: 0.0</li>
          </ul></div>
        </div>`,
      en: `<div class="cards-grid">
          <div class="info-card"><h4>REPORT TEMPLATE</h4><ul>
            <li>📌 Descriptive title</li><li>⚡ Severity (CVSS)</li>
            <li>📋 Steps to reproduce</li><li>💥 PoC</li><li>📊 Impact</li>
          </ul></div></div>`
    }
  },

  privesc: {
    icon: '⬆', badge: 'ADVANCED', badgeClass: 'advanced',
    title: { 'pt-BR': 'PRIVILEGE ESCALATION', en: 'PRIVILEGE ESCALATION' },
    desc: {
      'pt-BR': 'Você tem acesso. Agora, como se tornar root? PrivEsc é a arte de elevar privilégios.',
      en: 'You have access. Now how do you become root? PrivEsc is the art of privilege elevation.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Linux PrivEsc: SUID/SGID binários', tag: 'practice' },
        { text: 'Linux: sudo -l e GTFOBins', tag: 'practice' },
        { text: 'Linux: weak file permissions em /etc/passwd', tag: 'practice' },
        { text: 'Linux: Cron jobs exploitáveis', tag: 'practice' },
        { text: 'Linux: PATH hijacking', tag: 'practice' },
        { text: 'Linux: LD_PRELOAD exploitação', tag: 'practice' },
        { text: 'Windows: SeImpersonatePrivilege / Potato attacks', tag: 'practice' },
        { text: 'Windows: Unquoted service paths', tag: 'practice' },
        { text: 'Windows: DLL hijacking', tag: 'practice' },
        { text: 'Windows: AlwaysInstallElevated', tag: 'practice' },
        { text: 'Tools: LinPEAS, WinPEAS, LinEnum', tag: 'tool' },
      ],
      en: [
        { text: 'Linux PrivEsc: SUID/SGID binaries', tag: 'practice' },
        { text: 'Linux: sudo -l and GTFOBins', tag: 'practice' },
        { text: 'Linux: weak /etc/passwd permissions', tag: 'practice' },
        { text: 'Linux: Exploitable cron jobs', tag: 'practice' },
        { text: 'Linux: PATH hijacking', tag: 'practice' },
        { text: 'Windows: SeImpersonatePrivilege / Potato attacks', tag: 'practice' },
        { text: 'Windows: Unquoted service paths', tag: 'practice' },
        { text: 'Windows: DLL hijacking', tag: 'practice' },
        { text: 'Tools: LinPEAS, WinPEAS, LinEnum', tag: 'tool' },
      ]
    },
    tools: [
      { name: 'LinPEAS', desc: 'Enumeração automática Linux PrivEsc', url: 'https://github.com/carlospolop/PEASS-ng', type: 'FREE' },
      { name: 'WinPEAS', desc: 'Enumeração automática Windows PrivEsc', url: 'https://github.com/carlospolop/PEASS-ng', type: 'FREE' },
      { name: 'GTFOBins', desc: 'Unix binaries para escalada de privilégios', url: 'https://gtfobins.github.io', type: 'FREE' },
      { name: 'LOLBAS', desc: 'Windows living off the land binaries', url: 'https://lolbas-project.github.io', type: 'FREE' },
      { name: 'pspy', desc: 'Process spy para detectar cron jobs', url: 'https://github.com/DominicBreuker/pspy', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'TryHackMe - Linux PrivEsc', url: 'https://tryhackme.com/room/linuxprivesc', type: 'Lab' },
        { name: 'TryHackMe - Windows PrivEsc', url: 'https://tryhackme.com/room/windows10privesc', type: 'Lab' },
        { name: 'HackTricks - PrivEsc', url: 'https://book.hacktricks.xyz/linux-hardening/privilege-escalation', type: 'Referência' },
      ],
      en: [
        { name: 'TryHackMe - Linux PrivEsc', url: 'https://tryhackme.com/room/linuxprivesc', type: 'Lab' },
        { name: 'TryHackMe - Windows PrivEsc', url: 'https://tryhackme.com/room/windows10privesc', type: 'Lab' },
        { name: 'HackTricks - PrivEsc', url: 'https://book.hacktricks.xyz/linux-hardening/privilege-escalation', type: 'Reference' },
      ]
    },
    challenges: [
      { title: 'Linux PrivEsc Room', desc: 'TryHackMe Linux PrivEsc completo', difficulty: 'medium', xp: 250 },
      { title: 'SUID Binary Abuse', desc: 'Encontrar e explorar SUID bit em binário custom', difficulty: 'hard', xp: 350 },
      { title: 'HackTheBox - Easy Linux', desc: 'Rooted uma box easy no HTB via PrivEsc', difficulty: 'hard', xp: 500 },
    ],
    overview: {
      'pt-BR': `
        <div class="code-block"><span class="comment"># Linux PrivEsc Checklist</span>
<span class="cmd">sudo -l</span>  <span class="comment"># Verifique sudo privileges</span>
<span class="cmd">find / -perm -4000 2>/dev/null</span>  <span class="comment"># SUID files</span>
<span class="cmd">cat /etc/crontab</span>  <span class="comment"># Cron jobs</span>
<span class="cmd">ls -la /etc/passwd /etc/shadow</span>  <span class="comment"># Permissions</span>
<span class="cmd">env</span>  <span class="comment"># Environment variables</span>
<span class="cmd">curl -L https://github.com/carlospolop/PEASS-ng/releases/latest/download/linpeas.sh | sh</span></div>`,
      en: `<div class="code-block"><span class="cmd">sudo -l</span>
<span class="cmd">find / -perm -4000 2>/dev/null</span>
<span class="cmd">cat /etc/crontab</span></div>`
    }
  },

  redteam: {
    icon: '⚔', badge: 'ADVANCED', badgeClass: 'advanced',
    title: { 'pt-BR': 'RED TEAM', en: 'RED TEAM' },
    desc: {
      'pt-BR': 'Simular ataques reais de APTs. Red team é o nível mais alto de pentest ofensivo.',
      en: 'Simulate real APT attacks. Red team is the highest level of offensive pentest.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Metodologia Red Team: TIBER, CBEST', tag: 'theory' },
        { text: 'Phishing campaigns com GoPhish', tag: 'practice' },
        { text: 'C2 Frameworks: Cobalt Strike, Havoc, Sliver', tag: 'tool' },
        { text: 'Lateral movement: Pass-the-Hash, Pass-the-Ticket', tag: 'practice' },
        { text: 'Defense Evasion: AV/EDR bypass básico', tag: 'practice' },
        { text: 'Persistence: scheduled tasks, registry, cron', tag: 'practice' },
        { text: 'Exfiltração de dados', tag: 'practice' },
        { text: 'Relatório Red Team profissional', tag: 'practice' },
        { text: 'MITRE ATT&CK framework', tag: 'theory' },
      ],
      en: [
        { text: 'Red Team methodology: TIBER, CBEST', tag: 'theory' },
        { text: 'Phishing campaigns with GoPhish', tag: 'practice' },
        { text: 'C2 Frameworks: Cobalt Strike, Havoc, Sliver', tag: 'tool' },
        { text: 'Lateral movement: Pass-the-Hash, Pass-the-Ticket', tag: 'practice' },
        { text: 'Defense Evasion: basic AV/EDR bypass', tag: 'practice' },
        { text: 'Persistence: scheduled tasks, registry, cron', tag: 'practice' },
        { text: 'Data exfiltration', tag: 'practice' },
        { text: 'Professional Red Team report', tag: 'practice' },
        { text: 'MITRE ATT&CK framework', tag: 'theory' },
      ]
    },
    tools: [
      { name: 'Metasploit', desc: 'Framework de exploração', url: 'https://metasploit.com', type: 'FREE' },
      { name: 'Covenant / Havoc', desc: 'C2 frameworks open-source', url: 'https://github.com/HavocFramework/Havoc', type: 'FREE' },
      { name: 'GoPhish', desc: 'Plataforma de phishing', url: 'https://getgophish.com', type: 'FREE' },
      { name: 'Impacket', desc: 'Suite Python para protocolos de rede', url: 'https://github.com/fortra/impacket', type: 'FREE' },
      { name: 'BloodHound', desc: 'AD attack path visualization', url: 'https://github.com/BloodHoundAD/BloodHound', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'MITRE ATT&CK', url: 'https://attack.mitre.org', type: 'Framework' },
        { name: 'Red Team Development and Operations (livro)', url: '#', type: 'Livro' },
        { name: 'VX Underground (malware samples)', url: 'https://vxug.fakedoma.in', type: 'Referência' },
      ],
      en: [
        { name: 'MITRE ATT&CK', url: 'https://attack.mitre.org', type: 'Framework' },
        { name: 'Red Team Development and Operations (book)', url: '#', type: 'Book' },
      ]
    },
    challenges: [
      { title: 'Full Red Team Engagement', desc: 'Simulação completa: phish → acesso → lateral → root', difficulty: 'expert', xp: 1000 },
      { title: 'MITRE Mapping', desc: 'Mapear TTPs de um ataque real ao MITRE ATT&CK', difficulty: 'hard', xp: 400 },
    ],
    overview: {
      'pt-BR': `
        <div class="alert-box alert-danger">⚔️ Red Team requer autorização explícita. Nunca execute sem contrato assinado.</div>
        <div class="cards-grid">
          <div class="info-card"><h4>FASES RED TEAM</h4><ul>
            <li>1. Reconnaissance</li><li>2. Initial Access</li>
            <li>3. Execution</li><li>4. Persistence</li>
            <li>5. Privilege Escalation</li><li>6. Lateral Movement</li>
            <li>7. Collection & Exfiltration</li>
          </ul></div>
          <div class="info-card"><h4>MITRE ATT&CK</h4><ul>
            <li>14 Táticas principais</li><li>200+ Técnicas documentadas</li>
            <li>Mapeamento para defesa</li><li>Threat intelligence</li>
          </ul></div>
        </div>`,
      en: `<div class="alert-box alert-danger">⚔️ Red Team requires explicit authorization. Never execute without a signed contract.</div>`
    }
  },

  activedirectory: {
    icon: '🗂', badge: 'ADVANCED', badgeClass: 'advanced',
    title: { 'pt-BR': 'ACTIVE DIRECTORY', en: 'ACTIVE DIRECTORY' },
    desc: {
      'pt-BR': 'AD é o coração de qualquer empresa Windows. Comprometer o AD = Game Over para a organização.',
      en: 'AD is the heart of any Windows organization. Compromising AD = Game Over for the company.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Entender estrutura: Domínios, Florestas, OUs', tag: 'theory' },
        { text: 'LDAP enumeration de AD', tag: 'practice' },
        { text: 'Kerberoasting: obter TGS e crack offline', tag: 'practice' },
        { text: 'AS-REP Roasting', tag: 'practice' },
        { text: 'Pass-the-Hash com secretsdump', tag: 'practice' },
        { text: 'Pass-the-Ticket', tag: 'practice' },
        { text: 'DCSync attack', tag: 'practice' },
        { text: 'BloodHound: mapear caminhos de ataque', tag: 'tool' },
        { text: 'Golden Ticket e Silver Ticket', tag: 'practice' },
        { text: 'GPO abuse', tag: 'practice' },
      ],
      en: [
        { text: 'Understand structure: Domains, Forests, OUs', tag: 'theory' },
        { text: 'LDAP enumeration of AD', tag: 'practice' },
        { text: 'Kerberoasting: get TGS and offline crack', tag: 'practice' },
        { text: 'AS-REP Roasting', tag: 'practice' },
        { text: 'Pass-the-Hash with secretsdump', tag: 'practice' },
        { text: 'Pass-the-Ticket', tag: 'practice' },
        { text: 'DCSync attack', tag: 'practice' },
        { text: 'BloodHound: map attack paths', tag: 'tool' },
        { text: 'Golden Ticket and Silver Ticket', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'BloodHound', desc: 'AD attack path analysis', url: 'https://github.com/BloodHoundAD/BloodHound', type: 'FREE' },
      { name: 'Impacket Suite', desc: 'secretsdump, GetTGT, psexec, etc.', url: 'https://github.com/fortra/impacket', type: 'FREE' },
      { name: 'CrackMapExec', desc: 'Swiss army knife para AD', url: 'https://github.com/byt3bl33d3r/CrackMapExec', type: 'FREE' },
      { name: 'Mimikatz', desc: 'Extração de credenciais Windows', url: 'https://github.com/gentilkiwi/mimikatz', type: 'FREE' },
      { name: 'Rubeus', desc: 'Kerberos attacks toolset', url: 'https://github.com/GhostPack/Rubeus', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'TCM Security - Practical AD (curso)', url: 'https://academy.tcm-sec.com', type: 'Curso' },
        { name: 'TryHackMe - AD Basics', url: 'https://tryhackme.com/room/winadbasics', type: 'Lab' },
        { name: 'HackTricks - AD', url: 'https://book.hacktricks.xyz/windows-hardening/active-directory-methodology', type: 'Referência' },
      ],
      en: [
        { name: 'TCM Security - Practical AD (course)', url: 'https://academy.tcm-sec.com', type: 'Course' },
        { name: 'TryHackMe - AD Basics', url: 'https://tryhackme.com/room/winadbasics', type: 'Lab' },
        { name: 'HackTricks - AD', url: 'https://book.hacktricks.xyz/windows-hardening/active-directory-methodology', type: 'Reference' },
      ]
    },
    challenges: [
      { title: 'Kerberoasting Attack', desc: 'Extrair e crackear service account hash', difficulty: 'hard', xp: 400 },
      { title: 'BloodHound Path', desc: 'Encontrar caminho Domain Admin via BloodHound', difficulty: 'expert', xp: 600 },
      { title: 'GOAD Lab Full Pwn', desc: 'Comprometer o Game of Active Directory lab', difficulty: 'expert', xp: 1000 },
    ],
    overview: {
      'pt-BR': `
        <div class="code-block"><span class="comment"># Kerberoasting</span>
<span class="cmd">python3 GetUserSPNs.py -request -dc-ip 192.168.1.10 domain/user</span>
<span class="cmd">hashcat -m 13100 hash.txt /usr/share/wordlists/rockyou.txt</span>
<span class="comment"># BloodHound Collection</span>
<span class="cmd">SharpHound.exe -c All</span>
<span class="comment"># DCSync</span>
<span class="cmd">python3 secretsdump.py domain/admin@dc.domain.local</span></div>`,
      en: `<div class="code-block"><span class="cmd">python3 GetUserSPNs.py -request -dc-ip 192.168.1.10 domain/user</span></div>`
    }
  },

  wireless: {
    icon: '📡', badge: 'ADVANCED', badgeClass: 'advanced',
    title: { 'pt-BR': 'WIRELESS HACKING', en: 'WIRELESS HACKING' },
    desc: {
      'pt-BR': 'Ataques a redes Wi-Fi, Bluetooth e protocolos sem fio. Essencial para avaliações completas.',
      en: 'Attacks on Wi-Fi, Bluetooth and wireless protocols. Essential for complete assessments.'
    },
    checklist: {
      'pt-BR': [
        { text: 'WPA2 4-way handshake capture', tag: 'practice' },
        { text: 'Cracking offline com hashcat/aircrack-ng', tag: 'practice' },
        { text: 'Evil Twin Attack', tag: 'practice' },
        { text: 'WPS vulnerabilities (Pixie Dust)', tag: 'practice' },
        { text: 'PMKID attack', tag: 'practice' },
        { text: 'Deauth attack', tag: 'practice' },
        { text: 'Bluetooth reconnaissance', tag: 'practice' },
        { text: 'Rogue AP com hostapd-wpe', tag: 'practice' },
      ],
      en: [
        { text: 'WPA2 4-way handshake capture', tag: 'practice' },
        { text: 'Offline cracking with hashcat/aircrack-ng', tag: 'practice' },
        { text: 'Evil Twin Attack', tag: 'practice' },
        { text: 'WPS vulnerabilities (Pixie Dust)', tag: 'practice' },
        { text: 'PMKID attack', tag: 'practice' },
        { text: 'Deauth attack', tag: 'practice' },
        { text: 'Bluetooth reconnaissance', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'Aircrack-ng suite', desc: 'Suite completa para Wi-Fi hacking', url: 'https://aircrack-ng.org', type: 'FREE' },
      { name: 'hcxdumptool', desc: 'PMKID e handshake capture', url: 'https://github.com/ZerBea/hcxdumptool', type: 'FREE' },
      { name: 'Bettercap', desc: 'MITM e Wi-Fi attacks', url: 'https://bettercap.org', type: 'FREE' },
      { name: 'Kismet', desc: 'Wireless network detector', url: 'https://kismetwireless.net', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'Offensive Wi-Fi (TCM Security)', url: 'https://academy.tcm-sec.com', type: 'Curso' },
        { name: 'WiFi Hacking (TryHackMe)', url: 'https://tryhackme.com', type: 'Lab' },
      ],
      en: [
        { name: 'Offensive Wi-Fi (TCM Security)', url: 'https://academy.tcm-sec.com', type: 'Course' },
        { name: 'WiFi Hacking (TryHackMe)', url: 'https://tryhackme.com', type: 'Lab' },
      ]
    },
    challenges: [
      { title: 'WPA2 Crack', desc: 'Capturar e crackear handshake WPA2', difficulty: 'medium', xp: 250 },
      { title: 'Evil Twin + Captive Portal', desc: 'Montar AP falso com portal de login', difficulty: 'hard', xp: 400 },
    ],
    overview: {
      'pt-BR': `
        <div class="alert-box alert-danger">⚠️ Ataques a redes sem autorização são crime. Use apenas em redes próprias ou autorizadas.</div>
        <div class="code-block"><span class="comment"># Monitor mode</span>
<span class="cmd">airmon-ng start wlan0</span>
<span class="comment"># Capture handshake</span>
<span class="cmd">airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w capture wlan0mon</span>
<span class="comment"># Deauth</span>
<span class="cmd">aireplay-ng -0 10 -a AA:BB:CC:DD:EE:FF wlan0mon</span>
<span class="comment"># Crack</span>
<span class="cmd">aircrack-ng -w rockyou.txt capture.cap</span></div>`,
      en: `<div class="code-block"><span class="cmd">airmon-ng start wlan0</span>
<span class="cmd">airodump-ng wlan0mon</span></div>`
    }
  },

  wordlists: {
    icon: '📝', badge: 'INTERMEDIATE', badgeClass: 'intermediate',
    title: { 'pt-BR': 'WORDLISTS', en: 'WORDLISTS' },
    desc: {
      'pt-BR': 'A qualidade da sua wordlist define o sucesso do ataque. Aprenda a criar e usar as melhores.',
      en: 'The quality of your wordlist determines attack success. Learn to create and use the best ones.'
    },
    checklist: {
      'pt-BR': [
        { text: 'rockyou.txt — a wordlist mais famosa', tag: 'tool' },
        { text: 'SecLists — coleção definitiva de wordlists', tag: 'tool' },
        { text: 'Criar wordlists customizadas com CeWL', tag: 'practice' },
        { text: 'Criar wordlists com CUPP (perfil de alvo)', tag: 'practice' },
        { text: 'Hashcat rules para mutação de senhas', tag: 'practice' },
        { text: 'John the Ripper wordlists', tag: 'tool' },
        { text: 'FuzzDB para payloads de fuzzing', tag: 'tool' },
        { text: 'Assetnote Wordlists para recon web', tag: 'tool' },
      ],
      en: [
        { text: 'rockyou.txt — the most famous wordlist', tag: 'tool' },
        { text: 'SecLists — definitive wordlist collection', tag: 'tool' },
        { text: 'Create custom wordlists with CeWL', tag: 'practice' },
        { text: 'Create wordlists with CUPP (target profile)', tag: 'practice' },
        { text: 'Hashcat rules for password mutation', tag: 'practice' },
        { text: 'FuzzDB for fuzzing payloads', tag: 'tool' },
        { text: 'Assetnote Wordlists for web recon', tag: 'tool' },
      ]
    },
    tools: [
      { name: 'SecLists', desc: 'A maior coleção de wordlists', url: 'https://github.com/danielmiessler/SecLists', type: 'FREE' },
      { name: 'CeWL', desc: 'Spider customized wordlist de sites', url: 'https://github.com/digininja/CeWL', type: 'FREE' },
      { name: 'CUPP', desc: 'Wordlist baseada em perfil do alvo', url: 'https://github.com/Mebus/cupp', type: 'FREE' },
      { name: 'Mentalist', desc: 'GUI para criar wordlists inteligentes', url: 'https://github.com/sc0tfree/mentalist', type: 'FREE' },
      { name: 'Assetnote', desc: 'Wordlists para bug bounty e recon', url: 'https://wordlists.assetnote.io', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'SecLists GitHub', url: 'https://github.com/danielmiessler/SecLists', type: 'GitHub' },
        { name: 'Hashcat Rules', url: 'https://github.com/hashcat/hashcat/tree/master/rules', type: 'GitHub' },
      ],
      en: [
        { name: 'SecLists GitHub', url: 'https://github.com/danielmiessler/SecLists', type: 'GitHub' },
        { name: 'Hashcat Rules', url: 'https://github.com/hashcat/hashcat/tree/master/rules', type: 'GitHub' },
      ]
    },
    challenges: [
      { title: 'Custom Wordlist', desc: 'Criar wordlist customizada para empresa fictícia', difficulty: 'easy', xp: 80 },
      { title: 'Password Cracking', desc: 'Crackear hash MD5 com wordlist + rules', difficulty: 'medium', xp: 150 },
    ],
    overview: {
      'pt-BR': `
        <div class="cards-grid">
          <div class="info-card"><h4>WORDLISTS ESSENCIAIS</h4><ul>
            <li>rockyou.txt (14M senhas)</li><li>SecLists/Passwords/</li>
            <li>SecLists/Discovery/Web-Content/</li><li>SecLists/Fuzzing/</li>
            <li>Assetnote httparchive_*.txt</li>
          </ul></div>
          <div class="info-card"><h4>HASHCAT RULES</h4><ul>
            <li>best64.rule</li><li>rockyou-30000.rule</li>
            <li>dive.rule</li><li>OneRuleToRuleThemAll.rule</li>
          </ul></div>
        </div>
        <div class="code-block"><span class="comment"># CeWL - wordlist do site</span>
<span class="cmd">cewl https://target.com -d 3 -m 8 -o wordlist.txt</span>
<span class="comment"># Hashcat com rules</span>
<span class="cmd">hashcat -m 0 hash.txt rockyou.txt -r best64.rule</span></div>`,
      en: `<div class="code-block"><span class="cmd">cewl https://target.com -d 3 -m 8 -o wordlist.txt</span>
<span class="cmd">hashcat -m 0 hash.txt rockyou.txt -r best64.rule</span></div>`
    }
  },

  ferramentas: {
    icon: '🔧', badge: 'ALL LEVELS', badgeClass: 'intermediate',
    title: { 'pt-BR': 'FERRAMENTAS', en: 'TOOLS' },
    desc: {
      'pt-BR': 'Arsenal completo de ferramentas para cada fase do pentest.',
      en: 'Complete arsenal of tools for every phase of pentest.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Configurar e conhecer o Metasploit Framework', tag: 'tool' },
        { text: 'Nmap NSE scripts', tag: 'tool' },
        { text: 'John the Ripper para cracking offline', tag: 'tool' },
        { text: 'Hydra para brute-force de serviços', tag: 'tool' },
        { text: 'Netcat para shells e pivoting', tag: 'tool' },
        { text: 'Socat para portas e pivoting avançado', tag: 'tool' },
        { text: 'Chisel para tunneling HTTP', tag: 'tool' },
        { text: 'tcpdump para captura rápida', tag: 'tool' },
      ],
      en: [
        { text: 'Configure and know Metasploit Framework', tag: 'tool' },
        { text: 'Nmap NSE scripts', tag: 'tool' },
        { text: 'John the Ripper for offline cracking', tag: 'tool' },
        { text: 'Hydra for service brute-force', tag: 'tool' },
        { text: 'Netcat for shells and pivoting', tag: 'tool' },
        { text: 'Chisel for HTTP tunneling', tag: 'tool' },
      ]
    },
    tools: [
      { name: 'Metasploit', desc: 'O framework de exploração mais usado', url: 'https://metasploit.com', type: 'FREE' },
      { name: 'Nmap', desc: 'Scanner de redes e serviços', url: 'https://nmap.org', type: 'FREE' },
      { name: 'Hydra', desc: 'Brute force de serviços de rede', url: 'https://github.com/vanhauser-thc/thc-hydra', type: 'FREE' },
      { name: 'John the Ripper', desc: 'Password cracker clássico', url: 'https://openwall.com/john/', type: 'FREE' },
      { name: 'Hashcat', desc: 'GPU-accelerated password cracker', url: 'https://hashcat.net', type: 'FREE' },
      { name: 'Netcat', desc: 'TCP/UDP connections e shells', url: '#', type: 'FREE' },
      { name: 'Socat', desc: 'Bidirectional relay', url: 'https://linux.die.net/man/1/socat', type: 'FREE' },
      { name: 'Chisel', desc: 'TCP over HTTP tunneling', url: 'https://github.com/jpillora/chisel', type: 'FREE' },
      { name: 'Pwncat', desc: 'Post-exploitation shell framework', url: 'https://github.com/calebstewart/pwncat', type: 'FREE' },
      { name: 'Evil-WinRM', desc: 'WinRM shell para pentest Windows', url: 'https://github.com/Hackplayers/evil-winrm', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'Kali Tools Documentation', url: 'https://www.kali.org/tools/', type: 'Oficial' },
        { name: 'HackTricks - Tools', url: 'https://book.hacktricks.xyz', type: 'Referência' },
      ],
      en: [
        { name: 'Kali Tools Documentation', url: 'https://www.kali.org/tools/', type: 'Official' },
        { name: 'HackTricks - Tools', url: 'https://book.hacktricks.xyz', type: 'Reference' },
      ]
    },
    challenges: [
      { title: 'Metasploit MS17-010', desc: 'Explorar EternalBlue em VM Windows 7', difficulty: 'medium', xp: 200 },
      { title: 'Reverse Shell Lab', desc: 'Obter shell reversa de 5 formas diferentes', difficulty: 'hard', xp: 300 },
    ],
    overview: {
      'pt-BR': `
        <div class="cards-grid">
          <div class="info-card"><h4>RECONHECIMENTO</h4><ul>
            <li>Nmap, Masscan</li><li>theHarvester, Amass</li>
            <li>Shodan CLI, Censys</li><li>Recon-ng</li>
          </ul></div>
          <div class="info-card"><h4>EXPLORAÇÃO</h4><ul>
            <li>Metasploit Framework</li><li>SQLMap, XSSer</li>
            <li>Hydra, Medusa</li><li>Searchsploit</li>
          </ul></div>
          <div class="info-card"><h4>POST-EXPLOITATION</h4><ul>
            <li>Mimikatz, LinPEAS</li><li>BloodHound, SharpHound</li>
            <li>Chisel, Socat</li><li>Pwncat, Evil-WinRM</li>
          </ul></div>
          <div class="info-card"><h4>CRACKING</h4><ul>
            <li>Hashcat (GPU)</li><li>John the Ripper</li>
            <li>CrackStation</li><li>Ophcrack</li>
          </ul></div>
        </div>`,
      en: `<div class="cards-grid">
          <div class="info-card"><h4>RECON</h4><ul><li>Nmap, Masscan</li><li>theHarvester, Amass</li></ul></div>
          <div class="info-card"><h4>EXPLOITATION</h4><ul><li>Metasploit</li><li>SQLMap, Hydra</li></ul></div>
        </div>`
    }
  },

  labs: {
    icon: '🧪', badge: 'PRACTICE', badgeClass: 'intermediate',
    title: { 'pt-BR': 'LABS & CTFs', en: 'LABS & CTFs' },
    desc: {
      'pt-BR': 'Praticar é o único caminho. Aqui estão as melhores plataformas para treinar.',
      en: 'Practice is the only way. Here are the best platforms to train.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Criar conta no TryHackMe e completar primeiros 5 rooms', tag: 'practice' },
        { text: 'Criar conta no Hack The Box e rotar primeira máquina', tag: 'practice' },
        { text: 'Participar de um CTF ao vivo (picoCTF, CTFtime)', tag: 'challenge' },
        { text: 'Completar PortSwigger Web Academy — 5 labs', tag: 'practice' },
        { text: 'VulnHub: baixar e rotar VMs offline', tag: 'practice' },
        { text: 'PentesterLab: web fundamentals', tag: 'practice' },
        { text: 'Resolver 10 máquinas HTB (Easy)', tag: 'challenge' },
        { text: 'Escrever writeup de cada máquina resolvida', tag: 'practice' },
      ],
      en: [
        { text: 'Create TryHackMe account and complete first 5 rooms', tag: 'practice' },
        { text: 'Create Hack The Box account and root first machine', tag: 'practice' },
        { text: 'Participate in a live CTF (picoCTF, CTFtime)', tag: 'challenge' },
        { text: 'Complete PortSwigger Web Academy — 5 labs', tag: 'practice' },
        { text: 'VulnHub: download and root offline VMs', tag: 'practice' },
        { text: 'PentesterLab: web fundamentals', tag: 'practice' },
        { text: 'Solve 10 HTB machines (Easy)', tag: 'challenge' },
        { text: 'Write a writeup for each machine solved', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'Hack The Box', desc: 'A maior plataforma de hacking', url: 'https://hackthebox.com', type: 'FREE/PRO' },
      { name: 'TryHackMe', desc: 'Aprendizado guiado e gamificado', url: 'https://tryhackme.com', type: 'FREE/PRO' },
      { name: 'PortSwigger Academy', desc: 'Melhor plataforma para web hacking', url: 'https://portswigger.net/web-security', type: 'FREE' },
      { name: 'VulnHub', desc: 'VMs vulneráveis para download', url: 'https://vulnhub.com', type: 'FREE' },
      { name: 'PentesterLab', desc: 'Labs focados em web', url: 'https://pentesterlab.com', type: 'FREE/PRO' },
      { name: 'CTFtime', desc: 'Calendário e writeups de CTFs', url: 'https://ctftime.org', type: 'FREE' },
      { name: 'picoCTF', desc: 'CTF para iniciantes (Carnegie Mellon)', url: 'https://picoctf.org', type: 'FREE' },
      { name: 'PicoCTF / CyberDefenders', desc: 'Blue team + CTF challenges', url: 'https://cyberdefenders.org', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'IppSec YouTube (HTB writeups)', url: 'https://youtube.com/@ippsec', type: 'YouTube' },
        { name: 'HTB Starting Point (free)', url: 'https://app.hackthebox.com/starting-point', type: 'Grátis' },
      ],
      en: [
        { name: 'IppSec YouTube (HTB writeups)', url: 'https://youtube.com/@ippsec', type: 'YouTube' },
        { name: 'HTB Starting Point (free)', url: 'https://app.hackthebox.com/starting-point', type: 'Free' },
      ]
    },
    challenges: [
      { title: 'HTB Starting Point', desc: 'Completar todos os 4 níveis do Starting Point', difficulty: 'easy', xp: 300 },
      { title: 'picoCTF Top 100', desc: 'Atingir top 100 no picoCTF anual', difficulty: 'expert', xp: 800 },
    ],
    overview: {
      'pt-BR': `
        <div class="cards-grid">
          <div class="info-card"><h4>CATEGORIAS CTF</h4><ul>
            <li>🌐 Web — SQLi, XSS, LFI</li><li>📦 Pwn — buffer overflow</li>
            <li>🔐 Crypto — algoritmos, hashes</li><li>🔎 Forensics — memory, disk</li>
            <li>🔄 Reverse — assembly, decompilers</li><li>🌐 Network — pcap analysis</li>
          </ul></div>
          <div class="info-card"><h4>FERRAMENTAS CTF</h4><ul>
            <li>Ghidra / IDA Free (RE)</li><li>pwndbg / GEF (Pwn)</li>
            <li>Volatility (Forensics)</li><li>CyberChef (tudo)</li>
            <li>stegsolve, binwalk</li>
          </ul></div>
        </div>`,
      en: `<div class="cards-grid">
          <div class="info-card"><h4>CTF CATEGORIES</h4><ul>
            <li>🌐 Web</li><li>📦 Pwn</li><li>🔐 Crypto</li><li>🔎 Forensics</li>
          </ul></div></div>`
    }
  },

  certs: {
    icon: '🏆', badge: 'CERTIFICATION', badgeClass: 'advanced',
    title: { 'pt-BR': 'CERTIFICAÇÕES', en: 'CERTIFICATIONS' },
    desc: {
      'pt-BR': 'As certificações que o mercado realmente valoriza. Planeje sua jornada.',
      en: 'The certifications the market truly values. Plan your journey.'
    },
    checklist: {
      'pt-BR': [
        { text: 'CompTIA Security+ — base de segurança', tag: 'theory' },
        { text: 'eJPT (eLearnSecurity) — primeiro pentest cert', tag: 'practice' },
        { text: 'PNPT (TCM Security) — pentest prático', tag: 'practice' },
        { text: 'CEH (EC-Council) — reconhecimento corporativo', tag: 'theory' },
        { text: 'OSCP (OffSec) — o padrão ouro', tag: 'challenge' },
        { text: 'OSWP (OffSec) — wireless pentest', tag: 'practice' },
        { text: 'CRTE/CRTO — red team / AD', tag: 'practice' },
        { text: 'BSCP (PortSwigger) — web security', tag: 'practice' },
      ],
      en: [
        { text: 'CompTIA Security+ — security foundation', tag: 'theory' },
        { text: 'eJPT (eLearnSecurity) — first pentest cert', tag: 'practice' },
        { text: 'PNPT (TCM Security) — practical pentest', tag: 'practice' },
        { text: 'CEH (EC-Council) — corporate recognition', tag: 'theory' },
        { text: 'OSCP (OffSec) — the gold standard', tag: 'challenge' },
        { text: 'OSWP (OffSec) — wireless pentest', tag: 'practice' },
        { text: 'BSCP (PortSwigger) — web security', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'TCM Security Academy', desc: 'Melhor custo-benefício para PNPT', url: 'https://academy.tcm-sec.com', type: 'PAID' },
      { name: 'OffSec PEN-200', desc: 'Curso oficial para OSCP', url: 'https://offsec.com/courses/pen-200/', type: 'PAID' },
      { name: 'eLearnSecurity', desc: 'Plataforma para eJPT e mais', url: 'https://elearnsecurity.com', type: 'PAID' },
      { name: 'PortSwigger Burp Certified', desc: 'Certificação oficial Burp Suite', url: 'https://portswigger.net/web-security/certification', type: 'PAID' },
    ],
    resources: {
      'pt-BR': [
        { name: 'HTB Academy para OSCP prep', url: 'https://academy.hackthebox.com/path/preview/penetration-tester', type: 'Curso' },
        { name: 'TJNull OSCP List', desc: 'Lista de máquinas para prep OSCP', url: 'https://docs.google.com/spreadsheets/d/1dwSMIAPIam0PuRBkCiDI88pU3yzrqqHkDtBngUHNCw8', type: 'Lista' },
      ],
      en: [
        { name: 'HTB Academy for OSCP prep', url: 'https://academy.hackthebox.com/path/preview/penetration-tester', type: 'Course' },
        { name: 'TJNull OSCP List', url: 'https://docs.google.com/spreadsheets/d/1dwSMIAPIam0PuRBkCiDI88pU3yzrqqHkDtBngUHNCw8', type: 'List' },
      ]
    },
    challenges: [
      { title: 'eJPT Prep', desc: 'Completar todas as labs de prep para eJPT', difficulty: 'easy', xp: 200 },
      { title: 'OSCP Labs 30 Machines', desc: 'Rotar 30 máquinas do lab OSCP', difficulty: 'expert', xp: 2000 },
    ],
    overview: {
      'pt-BR': `
        <div class="cert-timeline">
          <div class="cert-tl-item">
            <div class="cert-tl-title">🟢 CompTIA Security+ / eJPT</div>
            <div class="cert-tl-desc">Entry level. 3-6 meses de estudo. Custo: $150-$200</div>
          </div>
          <div class="cert-tl-item">
            <div class="cert-tl-title">🔵 PNPT / CEH</div>
            <div class="cert-tl-desc">Intermediário. 6-12 meses. Custo: $400-$1000</div>
          </div>
          <div class="cert-tl-item">
            <div class="cert-tl-title">🟠 OSCP / BSCP / CRTO</div>
            <div class="cert-tl-desc">Avançado. 12-18 meses de prep. Custo: $1000-$1500</div>
          </div>
          <div class="cert-tl-item">
            <div class="cert-tl-title">🔴 OSED / OSEP / OSWE</div>
            <div class="cert-tl-desc">Elite OffSec certs. 2+ anos de experiência. $1500+</div>
          </div>
        </div>`,
      en: `<div class="cert-timeline">
          <div class="cert-tl-item"><div class="cert-tl-title">🟢 eJPT / Security+</div><div class="cert-tl-desc">Entry level. 3-6 months. Cost: $150-$200</div></div>
          <div class="cert-tl-item"><div class="cert-tl-title">🔵 PNPT / CEH</div><div class="cert-tl-desc">Intermediate. 6-12 months. Cost: $400-$1000</div></div>
          <div class="cert-tl-item"><div class="cert-tl-title">🟠 OSCP</div><div class="cert-tl-desc">Advanced. 12-18 months prep. Cost: $1000+</div></div>
        </div>`
    }
  },

  projetos: {
    icon: '⚙', badge: 'PROJECTS', badgeClass: 'advanced',
    title: { 'pt-BR': 'PROJETOS REAIS', en: 'REAL PROJECTS' },
    desc: {
      'pt-BR': 'Portfólio é tudo. Construa projetos reais que demonstram suas habilidades.',
      en: 'Portfolio is everything. Build real projects that demonstrate your skills.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Port Scanner em Python com output formatado', tag: 'practice' },
        { text: 'Subdomain Enumerator com resolução DNS', tag: 'practice' },
        { text: 'Wordlist Parser e gerador customizado', tag: 'practice' },
        { text: 'Mini Web Vulnerability Scanner', tag: 'practice' },
        { text: 'Automation Recon Pipeline (bash/python)', tag: 'practice' },
        { text: 'Bug Bounty Report Template profissional', tag: 'practice' },
        { text: 'Web Vulnerability Lab (DVWA customizado)', tag: 'practice' },
        { text: 'Pentest Report Generator', tag: 'practice' },
      ],
      en: [
        { text: 'Python Port Scanner with formatted output', tag: 'practice' },
        { text: 'Subdomain Enumerator with DNS resolution', tag: 'practice' },
        { text: 'Wordlist Parser and custom generator', tag: 'practice' },
        { text: 'Mini Web Vulnerability Scanner', tag: 'practice' },
        { text: 'Recon Automation Pipeline (bash/python)', tag: 'practice' },
        { text: 'Professional Bug Bounty Report Template', tag: 'practice' },
        { text: 'Pentest Report Generator', tag: 'practice' },
      ]
    },
    tools: [
      { name: 'Python 3', desc: 'Principal linguagem para ferramentas', url: 'https://python.org', type: 'FREE' },
      { name: 'Go', desc: 'Ideal para ferramentas de segurança rápidas', url: 'https://golang.org', type: 'FREE' },
      { name: 'Docker', desc: 'Containerização de labs', url: 'https://docker.com', type: 'FREE' },
      { name: 'GitHub', desc: 'Hospedar e versionar projetos', url: 'https://github.com', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'Black Hat Python (livro)', url: 'https://nostarch.com/black-hat-python2E', type: 'Livro' },
        { name: 'Automate the Boring Stuff (Python)', url: 'https://automatetheboringstuff.com', type: 'Grátis' },
      ],
      en: [
        { name: 'Black Hat Python (book)', url: 'https://nostarch.com/black-hat-python2E', type: 'Book' },
        { name: 'Automate the Boring Stuff (Python)', url: 'https://automatetheboringstuff.com', type: 'Free' },
      ]
    },
    challenges: [],
    overview: {
      'pt-BR': `<div class="project-grid">
          <div class="project-card">
            <div class="proj-level mini">MINI</div>
            <div class="proj-title">🔍 Port Scanner</div>
            <div class="proj-desc">Scanner de portas TCP com detecção de serviços e banner grabbing</div>
            <div class="proj-tech"><span>Python</span><span>Socket</span><span>Threading</span></div>
            <button class="proj-start-btn" onclick="showProjectCode('portscanner')">▶ Ver Código</button>
          </div>
          <div class="project-card">
            <div class="proj-level mini">MINI</div>
            <div class="proj-title">🌐 Subdomain Enum</div>
            <div class="proj-desc">Enumerador de subdomínios com wordlist e resolução DNS paralela</div>
            <div class="proj-tech"><span>Python</span><span>DNS</span><span>asyncio</span></div>
            <button class="proj-start-btn" onclick="showProjectCode('subdomainenum')">▶ Ver Código</button>
          </div>
          <div class="project-card">
            <div class="proj-level intermediate">INTERMEDIÁRIO</div>
            <div class="proj-title">🤖 Recon Automation</div>
            <div class="proj-desc">Pipeline de recon que integra subfinder, httpx, nuclei e gera relatório</div>
            <div class="proj-tech"><span>Bash</span><span>Python</span><span>API</span></div>
            <button class="proj-start-btn" onclick="showProjectCode('reconauto')">▶ Ver Código</button>
          </div>
          <div class="project-card">
            <div class="proj-level intermediate">INTERMEDIÁRIO</div>
            <div class="proj-title">🕵️ Web Vuln Scanner</div>
            <div class="proj-desc">Scanner básico de vulnerabilidades web: headers, SQLi, XSS, LFI</div>
            <div class="proj-tech"><span>Python</span><span>requests</span><span>BeautifulSoup</span></div>
            <button class="proj-start-btn" onclick="showProjectCode('webscanner')">▶ Ver Código</button>
          </div>
          <div class="project-card">
            <div class="proj-level advanced">AVANÇADO</div>
            <div class="proj-title">📊 Report Generator</div>
            <div class="proj-desc">Gerador de relatório de pentest profissional em PDF/HTML</div>
            <div class="proj-tech"><span>Python</span><span>Jinja2</span><span>HTML</span></div>
            <button class="proj-start-btn" onclick="showProjectCode('reportgen')">▶ Ver Código</button>
          </div>
          <div class="project-card">
            <div class="proj-level advanced">AVANÇADO</div>
            <div class="proj-title">🔐 Wordlist Builder</div>
            <div class="proj-desc">Gerador de wordlist inteligente baseado em OSINT + mutações</div>
            <div class="proj-tech"><span>Python</span><span>OSINT API</span><span>hashcat rules</span></div>
            <button class="proj-start-btn" onclick="showProjectCode('wordlistbuilder')">▶ Ver Código</button>
          </div>
        </div>`,
      en: `<div class="project-grid">
          <div class="project-card">
            <div class="proj-level mini">MINI</div>
            <div class="proj-title">🔍 Port Scanner</div>
            <div class="proj-desc">TCP port scanner with service detection and banner grabbing</div>
            <div class="proj-tech"><span>Python</span><span>Socket</span><span>Threading</span></div>
            <button class="proj-start-btn">▶ View Code</button>
          </div>
          <div class="project-card">
            <div class="proj-level intermediate">INTERMEDIATE</div>
            <div class="proj-title">🤖 Recon Automation</div>
            <div class="proj-desc">Recon pipeline integrating subfinder, httpx, nuclei and report generation</div>
            <div class="proj-tech"><span>Bash</span><span>Python</span><span>API</span></div>
            <button class="proj-start-btn">▶ View Code</button>
          </div>
        </div>`
    }
  },

  recursos: {
    icon: '📚', badge: 'RESOURCES', badgeClass: 'intermediate',
    title: { 'pt-BR': 'RECURSOS EXTRAS', en: 'EXTRA RESOURCES' },
    desc: {
      'pt-BR': 'Os melhores livros, canais, comunidades e materiais para turbinar seus estudos.',
      en: 'The best books, channels, communities and materials to boost your studies.'
    },
    checklist: {
      'pt-BR': [
        { text: 'Seguir IppSec no YouTube', tag: 'theory' },
        { text: 'Entrar em comunidades: HTB Discord, r/netsec', tag: 'practice' },
        { text: 'Ler o livro "Hacking: The Art of Exploitation"', tag: 'theory' },
        { text: 'Manter blog/GitHub com writeups', tag: 'practice' },
        { text: 'Assinar newsletter: tl;dr sec, Risky Business', tag: 'theory' },
        { text: 'Praticar diariamente — mesmo que 30 minutos', tag: 'challenge' },
      ],
      en: [
        { text: 'Follow IppSec on YouTube', tag: 'theory' },
        { text: 'Join communities: HTB Discord, r/netsec', tag: 'practice' },
        { text: 'Read "Hacking: The Art of Exploitation"', tag: 'theory' },
        { text: 'Maintain blog/GitHub with writeups', tag: 'practice' },
        { text: 'Subscribe newsletters: tl;dr sec, Risky Business', tag: 'theory' },
        { text: 'Practice daily — even 30 minutes', tag: 'challenge' },
      ]
    },
    tools: [
      { name: 'HackTricks', desc: 'A maior referência de pentest', url: 'https://book.hacktricks.xyz', type: 'FREE' },
      { name: 'GTFOBins', desc: 'Unix privesc binaries', url: 'https://gtfobins.github.io', type: 'FREE' },
      { name: 'ExplainShell', desc: 'Explica comandos shell', url: 'https://explainshell.com', type: 'FREE' },
      { name: 'CyberChef', desc: 'Swiss army knife de encode/decode', url: 'https://gchq.github.io/CyberChef/', type: 'FREE' },
      { name: 'RevShells', desc: 'Gerador de reverse shells', url: 'https://revshells.com', type: 'FREE' },
      { name: 'PayloadsAllTheThings', desc: 'Payloads para tudo', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', type: 'FREE' },
    ],
    resources: {
      'pt-BR': [
        { name: 'IppSec YouTube', url: 'https://youtube.com/@ippsec', type: 'YouTube' },
        { name: 'John Hammond YouTube', url: 'https://youtube.com/@_JohnHammond', type: 'YouTube' },
        { name: 'TCM Security YouTube', url: 'https://youtube.com/@TCMSecurityAcademy', type: 'YouTube' },
        { name: 'Hacking: The Art of Exploitation', url: 'https://nostarch.com/hacking2', type: 'Livro' },
        { name: 'The Hacker Playbook 3', url: 'https://securepla.net/hacker-playbook-3/', type: 'Livro' },
        { name: 'r/netsec - Reddit', url: 'https://reddit.com/r/netsec', type: 'Comunidade' },
        { name: 'tl;dr sec Newsletter', url: 'https://tldrsec.com', type: 'Newsletter' },
        { name: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', type: 'GitHub' },
      ],
      en: [
        { name: 'IppSec YouTube', url: 'https://youtube.com/@ippsec', type: 'YouTube' },
        { name: 'John Hammond YouTube', url: 'https://youtube.com/@_JohnHammond', type: 'YouTube' },
        { name: 'Hacking: The Art of Exploitation', url: 'https://nostarch.com/hacking2', type: 'Book' },
        { name: 'The Hacker Playbook 3', url: 'https://securepla.net/hacker-playbook-3/', type: 'Book' },
        { name: 'r/netsec - Reddit', url: 'https://reddit.com/r/netsec', type: 'Community' },
        { name: 'tl;dr sec Newsletter', url: 'https://tldrsec.com', type: 'Newsletter' },
        { name: 'PayloadsAllTheThings', url: 'https://github.com/swisskyrepo/PayloadsAllTheThings', type: 'GitHub' },
      ]
    },
    challenges: [],
    overview: {
      'pt-BR': `
        <div class="cards-grid">
          <div class="info-card"><h4>📺 YOUTUBE</h4><ul>
            <li>IppSec — HTB Walkthroughs</li><li>John Hammond — CTFs</li>
            <li>TCM Security — pentest</li><li>LiveOverflow — baixo nível</li>
            <li>NahamSec — bug bounty</li>
          </ul></div>
          <div class="info-card"><h4>📖 LIVROS</h4><ul>
            <li>The Web App Hacker's Handbook</li><li>Hacking: Art of Exploitation</li>
            <li>Black Hat Python</li><li>The Hacker Playbook 3</li>
            <li>Bug Bounty Bootcamp</li>
          </ul></div>
          <div class="info-card"><h4>🌐 CHEATSHEETS</h4><ul>
            <li>HackTricks (book.hacktricks.xyz)</li><li>PayloadsAllTheThings</li>
            <li>PentestMonkey</li><li>GTFOBins</li><li>RevShells.com</li>
          </ul></div>
          <div class="info-card"><h4>💬 COMUNIDADES</h4><ul>
            <li>HTB Discord</li><li>r/netsec / r/hacking</li>
            <li>Twitter/X: #infosec</li><li>0x00sec Forum</li>
            <li>Slack da OWASP</li>
          </ul></div>
        </div>`,
      en: `<div class="cards-grid">
          <div class="info-card"><h4>📺 YOUTUBE</h4><ul>
            <li>IppSec</li><li>John Hammond</li><li>TCM Security</li><li>LiveOverflow</li>
          </ul></div>
          <div class="info-card"><h4>📖 BOOKS</h4><ul>
            <li>Hacking: Art of Exploitation</li><li>Black Hat Python</li><li>Bug Bounty Bootcamp</li>
          </ul></div>
        </div>`
    }
  }
};

// ─────────────────────────────────────
// STATE
// ─────────────────────────────────────
let currentLang = localStorage.getItem('hr_lang') || 'pt-BR';
let progress = JSON.parse(localStorage.getItem('hr_progress') || '{}');
let sidebarOpen = false;

// ─────────────────────────────────────
// INIT
// ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildAllModules();
  applyI18n();
  updateAllProgress();
  startClock();
  initMatrix();
  initParticles();
  initTypingEffect();
  initCounters();
  initSidebar();
  initTerminal();
  initSearch();
  initScanlines();
  // restore last page
  const lastPage = localStorage.getItem('hr_lastPage') || 'home';
  navigateTo(lastPage, false);
});

// ─────────────────────────────────────
// MODULE BUILDER
// ─────────────────────────────────────
function buildAllModules() {
  const container = document.getElementById('dynamic-modules');
  Object.keys(MODULES).forEach(key => {
    const mod = MODULES[key];
    const div = document.createElement('section');
    div.className = 'module-page mod-content';
    div.id = `module-${key}`;
    div.innerHTML = buildModuleHTML(key, mod);
    container.appendChild(div);
  });
}

function buildModuleHTML(key, mod) {
  const lang = currentLang;
  const title = mod.title[lang] || mod.title['pt-BR'];
  const desc = mod.desc[lang] || mod.desc['pt-BR'];
  const checklist = mod.checklist[lang] || mod.checklist['pt-BR'];
  const resources = mod.resources[lang] || mod.resources['pt-BR'];
  const overview = mod.overview[lang] || mod.overview['pt-BR'];
  const isEN = lang === 'en';

  const tabs = [
    { id: 'overview',   label: isEN ? 'Overview'    : 'Visão Geral' },
    { id: 'content',    label: isEN ? '📖 Study'     : '📖 Conteúdo' },
    { id: 'exercises',  label: isEN ? '✏️ Exercises'  : '✏️ Exercícios' },
    { id: 'checklist',  label: 'Checklist' },
    { id: 'tools',      label: isEN ? 'Tools'        : 'Ferramentas' },
    { id: 'resources',  label: isEN ? 'Resources'    : 'Recursos' },
    { id: 'challenges', label: isEN ? 'Challenges'   : 'Desafios' },
    { id: 'projects',   label: isEN ? 'Projects'     : 'Projetos' },
  ];

  const tabBtns = tabs.map((t, i) =>
    `<button class="tab-btn${i === 0 ? ' active' : ''}" onclick="switchTab('${key}','${t.id}',this)">${t.label}</button>`
  ).join('');

  // Checklist items
  const checkItems = checklist.map((item, i) => {
    const done = progress[`${key}_${i}`] ? 'done' : '';
    const checked = done ? '✓' : '';
    const tagClass = `tag-${item.tag}`;
    return `<li class="${done}" onclick="toggleCheck('${key}',${i},this)">
      <div class="check-box">${checked}</div>
      <span class="check-text">${item.text}</span>
      <span class="check-tag ${tagClass}">${item.tag}</span>
    </li>`;
  }).join('');

  // Tools table
  const toolRows = (mod.tools || []).map(t =>
    `<tr><td><strong>${t.name}</strong></td><td>${t.desc}</td>
    <td><a href="${t.url}" target="_blank" rel="noopener">${t.url.replace('https://', '')}</a></td>
    <td><span class="check-tag tag-${t.type === 'FREE' ? 'practice' : t.type === 'PAID' ? 'challenge' : 'theory'}">${t.type}</span></td></tr>`
  ).join('');

  // Resources list
  const resItems = (resources || []).map(r =>
    `<li><a href="${r.url}" target="_blank" rel="noopener">${r.name}</a>
    <span class="link-badge">${r.type}</span></li>`
  ).join('');

  // Challenges
  const chalItems = (mod.challenges || []).map(c =>
    `<div class="challenge-card">
      <div class="ch-difficulty ${c.difficulty}">${c.difficulty.toUpperCase()}</div>
      <div class="ch-title">${c.title}</div>
      <div class="ch-desc">${c.desc}</div>
      <div class="ch-xp">⭐ +${c.xp} XP</div>
    </div>`
  ).join('') || `<p style="color:var(--text-muted);font-size:13px">${isEN ? 'Coming soon...' : 'Em breve...'}</p>`;

  // Projects
  const projContent = mod.overview?.['pt-BR']?.includes('project-grid')
    ? `<div style="color:var(--text-muted);font-size:13px">${isEN ? 'See Projects module for full project list.' : 'Veja o módulo Projetos para a lista completa.'}</div>`
    : `<div class="alert-box alert-info">${isEN ? 'Build something related to this module! Document it on GitHub.' : 'Construa algo relacionado a este módulo! Documente no GitHub.'}</div>`;

  const doneCount = checklist.filter((_, i) => progress[`${key}_${i}`]).length;
  const pct = Math.round((doneCount / checklist.length) * 100) || 0;

  return `
    <div class="mod-header">
      <div class="mod-badge phase-badge ${mod.badgeClass}">${mod.badge}</div>
      <h2 class="mod-title">${title}</h2>
      <p class="mod-desc">${desc}</p>
    </div>
    <div class="mod-progress">
      <span class="mod-prog-label">${isEN ? 'Progress' : 'Progresso'}</span>
      <div class="mod-prog-bar"><div class="mod-prog-fill" id="modprog-${key}" style="width:${pct}%"></div></div>
      <span class="mod-prog-pct" id="modpct-${key}">${pct}%</span>
    </div>
    <div class="mod-tabs">${tabBtns}</div>
    <div class="tab-panel active" id="tab-${key}-overview">${overview}</div>
    <div class="tab-panel lazy-content" id="tab-${key}-content" data-lazy="content" data-module="${key}"><div class="lazy-placeholder"><span class="lazy-spinner">⟳</span> Carregando conteúdo...</div></div>
    <div class="tab-panel lazy-content" id="tab-${key}-exercises" data-lazy="exercises" data-module="${key}"><div class="lazy-placeholder"><span class="lazy-spinner">⟳</span> Carregando exercícios...</div></div>
    <div class="tab-panel" id="tab-${key}-checklist">
      <ul class="checklist" id="checklist-${key}">${checkItems}</ul>
    </div>
    <div class="tab-panel" id="tab-${key}-tools">
      <table class="tool-table">
        <thead><tr><th>${isEN ? 'Tool' : 'Ferramenta'}</th><th>${isEN ? 'Description' : 'Descrição'}</th><th>URL</th><th>Tipo</th></tr></thead>
        <tbody>${toolRows}</tbody>
      </table>
    </div>
    <div class="tab-panel" id="tab-${key}-resources"><ul class="link-list">${resItems}</ul></div>
    <div class="tab-panel" id="tab-${key}-challenges"><div class="challenge-grid">${chalItems}</div></div>
    <div class="tab-panel" id="tab-${key}-projects">${projContent}</div>
  `;
}

// ─────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────
function navigateTo(moduleKey, saveToStorage = true) {
  // Hide all
  document.querySelectorAll('.module-page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Show target
  const target = document.getElementById(`module-${moduleKey}`);
  if (target) target.classList.add('active');

  const navItem = document.querySelector(`[data-module="${moduleKey}"]`);
  if (navItem) navItem.classList.add('active');

  if (saveToStorage) localStorage.setItem('hr_lastPage', moduleKey);

  // Close sidebar on mobile
  if (window.innerWidth < 900) closeSidebar();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.navigateTo = navigateTo;

// ─────────────────────────────────────
// TABS
// ─────────────────────────────────────
function switchTab(moduleKey, tabId, btn) {
  const panels = document.querySelectorAll(`#module-${moduleKey} .tab-panel`);
  panels.forEach(p => p.classList.remove('active'));
  document.querySelectorAll(`#module-${moduleKey} .tab-btn`).forEach(b => b.classList.remove('active'));

  const panel = document.getElementById(`tab-${moduleKey}-${tabId}`);
  if (panel) {
    panel.classList.add('active');
    // Lazy-load content/exercises on first click
    if (panel.classList.contains('lazy-content') && !panel.dataset.loaded) {
      const lazyType = panel.dataset.lazy;
      const mod = panel.dataset.module;
      if (lazyType === 'content' && typeof buildStudyHTML === 'function') {
        panel.innerHTML = buildStudyHTML(mod);
      } else if (lazyType === 'exercises' && typeof buildExerciseHTML === 'function') {
        panel.innerHTML = buildExerciseHTML(mod);
      }
      panel.dataset.loaded = '1';
    }
  }
  if (btn) btn.classList.add('active');
}
window.switchTab = switchTab;

// ─────────────────────────────────────
// PROGRESS / CHECKLIST
// ─────────────────────────────────────
function toggleCheck(moduleKey, idx, el) {
  const storKey = `${moduleKey}_${idx}`;
  progress[storKey] = !progress[storKey];
  localStorage.setItem('hr_progress', JSON.stringify(progress));

  el.classList.toggle('done', progress[storKey]);
  const box = el.querySelector('.check-box');
  box.textContent = progress[storKey] ? '✓' : '';

  updateModuleProgress(moduleKey);
  updateGlobalProgress();
}
window.toggleCheck = toggleCheck;

function updateModuleProgress(key) {
  const mod = MODULES[key];
  if (!mod) return;
  const lang = currentLang;
  const list = mod.checklist[lang] || mod.checklist['pt-BR'];
  const done = list.filter((_, i) => progress[`${key}_${i}`]).length;
  const pct = Math.round((done / list.length) * 100) || 0;

  const fill = document.getElementById(`modprog-${key}`);
  const pctEl = document.getElementById(`modpct-${key}`);
  if (fill) fill.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;

  // Update sidebar check
  const check = document.getElementById(`check-${key}`);
  const navItem = document.querySelector(`[data-module="${key}"]`);
  if (check) {
    if (pct === 100) {
      check.textContent = '✓';
      navItem?.classList.add('completed');
    } else if (pct > 0) {
      check.textContent = `${pct}%`;
      navItem?.classList.remove('completed');
    } else {
      check.textContent = '○';
      navItem?.classList.remove('completed');
    }
  }
}

function updateAllProgress() {
  Object.keys(MODULES).forEach(key => updateModuleProgress(key));
  updateGlobalProgress();
}

function updateGlobalProgress() {
  let totalItems = 0, doneItems = 0;
  Object.keys(MODULES).forEach(key => {
    const mod = MODULES[key];
    const lang = currentLang;
    const list = mod.checklist[lang] || mod.checklist['pt-BR'];
    totalItems += list.length;
    list.forEach((_, i) => { if (progress[`${key}_${i}`]) doneItems++; });
  });

  const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
  const fill = document.getElementById('global-progress-fill');
  const pctEl = document.getElementById('global-pct');
  if (fill) fill.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;

  // Count completed modules
  let completedModules = 0;
  Object.keys(MODULES).forEach(key => {
    const mod = MODULES[key];
    const lang = currentLang;
    const list = mod.checklist[lang] || mod.checklist['pt-BR'];
    const done = list.filter((_, i) => progress[`${key}_${i}`]).length;
    if (done === list.length && list.length > 0) completedModules++;
  });

  const cc = document.getElementById('completed-count');
  if (cc) cc.textContent = completedModules;
}

// ─────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────
function initSidebar() {
  const toggle = document.getElementById('sidebar-toggle');
  const overlay = document.getElementById('sidebar-overlay');
  const nav = document.getElementById('sidebar-nav');
  const resetBtn = document.getElementById('reset-btn');

  toggle.addEventListener('click', () => {
    sidebarOpen ? closeSidebar() : openSidebar();
  });
  overlay.addEventListener('click', closeSidebar);

  nav.addEventListener('click', e => {
    const item = e.target.closest('.nav-item');
    if (item) navigateTo(item.dataset.module);
  });

  resetBtn.addEventListener('click', () => {
    if (confirm(currentLang === 'pt-BR' ? 'Resetar todo o progresso?' : 'Reset all progress?')) {
      progress = {};
      localStorage.removeItem('hr_progress');
      updateAllProgress();
    }
  });
}

function openSidebar() {
  sidebarOpen = true;
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebar-overlay').classList.add('active');
}
function closeSidebar() {
  sidebarOpen = false;
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('active');
}

// ─────────────────────────────────────
// I18N
// ─────────────────────────────────────
function applyI18n() {
  const t = TRANSLATIONS[currentLang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) el.innerHTML = t[key];
  });
  const flag = document.getElementById('lang-flag');
  const label = document.getElementById('lang-label');
  if (flag) flag.textContent = currentLang === 'pt-BR' ? '🇧🇷' : '🇺🇸';
  if (label) label.textContent = currentLang === 'pt-BR' ? 'PT' : 'EN';
}

document.getElementById('lang-btn').addEventListener('click', () => {
  currentLang = currentLang === 'pt-BR' ? 'en' : 'pt-BR';
  localStorage.setItem('hr_lang', currentLang);
  applyI18n();
  // Rebuild modules in new language
  const container = document.getElementById('dynamic-modules');
  container.innerHTML = '';
  buildAllModules();
  updateAllProgress();
  const lastPage = localStorage.getItem('hr_lastPage') || 'home';
  navigateTo(lastPage, false);
});

// ─────────────────────────────────────
// CLOCK
// ─────────────────────────────────────
function startClock() {
  function tick() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    const el = document.getElementById('terminal-clock');
    if (el) el.textContent = `${h}:${m}:${s}`;
  }
  tick();
  setInterval(tick, 1000);
}

// ─────────────────────────────────────
// MATRIX RAIN
// ─────────────────────────────────────
function initMatrix() {
  const canvas = document.getElementById('matrix-bg');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ01ABCDEFabcdef!@#$%^&*';
  const fontSize = 14;
  const cols = Math.floor(canvas.width / fontSize);
  const drops = Array(cols).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(2,10,4,0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00ff41';
    ctx.font = `${fontSize}px 'Share Tech Mono'`;
    drops.forEach((y, i) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, y * fontSize);
      if (y * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }
  setInterval(draw, 50);

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// ─────────────────────────────────────
// PARTICLES
// ─────────────────────────────────────
function initParticles() {
  const container = document.getElementById('particles-container');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.width = `${Math.random() * 3 + 1}px`;
    p.style.height = p.style.width;
    p.style.animationDuration = `${Math.random() * 15 + 8}s`;
    p.style.animationDelay = `${Math.random() * 10}s`;
    const colors = ['#00ff41', '#00d4ff', '#bc00ff', '#ffe600'];
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    container.appendChild(p);
  }
}

// ─────────────────────────────────────
// TYPING EFFECT
// ─────────────────────────────────────
function initTypingEffect() {
  const el = document.getElementById('hero-subtitle');
  if (!el) return;
  const texts = currentLang === 'pt-BR'
    ? ['> Hacking Ético', '> Pentest Profissional', '> Bug Bounty Hunter', '> Red Team Operator', '> Security Researcher']
    : ['> Ethical Hacking', '> Professional Pentest', '> Bug Bounty Hunter', '> Red Team Operator', '> Security Researcher'];
  let textIdx = 0, charIdx = 0, isDeleting = false;

  function type() {
    const current = texts[textIdx];
    if (isDeleting) {
      charIdx--;
    } else {
      charIdx++;
    }
    el.innerHTML = current.slice(0, charIdx) + '<span class="cursor-blink"></span>';
    let delay = isDeleting ? 50 : 100;
    if (!isDeleting && charIdx === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      textIdx = (textIdx + 1) % texts.length;
      delay = 300;
    }
    setTimeout(type, delay);
  }
  type();
}

// ─────────────────────────────────────
// COUNTER ANIMATIONS
// ─────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    let count = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      counter.textContent = count;
      if (count >= target) clearInterval(timer);
    }, 25);
  });
}

// ─────────────────────────────────────
// SEARCH
// ─────────────────────────────────────
function initSearch() {
  const input = document.getElementById('sidebar-search');
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    document.querySelectorAll('.nav-item[data-module]').forEach(item => {
      const text = item.querySelector('.nav-text')?.textContent.toLowerCase() || '';
      item.style.display = text.includes(q) || q === '' ? '' : 'none';
    });
  });
}

// ─────────────────────────────────────
// SCANLINES
// ─────────────────────────────────────
function initScanlines() {
  const btn = document.getElementById('scanlines-btn');
  const scanlines = document.getElementById('scanlines');
  let active = localStorage.getItem('hr_scanlines') === '1';
  if (active) scanlines.classList.add('active');
  btn.addEventListener('click', () => {
    active = !active;
    scanlines.classList.toggle('active', active);
    localStorage.setItem('hr_scanlines', active ? '1' : '0');
  });
}

// ─────────────────────────────────────
// TERMINAL
// ─────────────────────────────────────
const TERMINAL_COMMANDS = {
  help: () => `<span class="t-info">Available commands:</span>
  help         — show this help
  clear        — clear terminal
  modules      — list all modules
  go [module]  — navigate to module
  progress     — show progress stats
  matrix       — toggle matrix intensity
  whoami       — who are you?
  date         — current date/time
  ls           — list modules
  cat readme   — show readme`,
  clear: () => { document.getElementById('terminal-body').innerHTML = ''; return ''; },
  whoami: () => '<span class="t-success">hacker@roadmap-br ~$ you are: a future security professional</span>',
  date: () => `<span class="t-info">${new Date().toString()}</span>`,
  ls: () => '<span class="t-success">' + Object.keys(MODULES).join('  ') + '</span>',
  modules: () => '<span class="t-info">' + Object.entries(MODULES).map(([k, v]) => `${k.padEnd(20)} ${v.title['pt-BR']}`).join('\n') + '</span>',
  progress: () => {
    let done = 0, total = 0;
    Object.keys(MODULES).forEach(k => {
      const list = MODULES[k].checklist['pt-BR'];
      total += list.length;
      list.forEach((_, i) => { if (progress[`${k}_${i}`]) done++; });
    });
    return `<span class="t-success">Progress: ${done}/${total} items (${Math.round(done/total*100)}%)</span>`;
  },
  'cat readme': () => '<span class="t-info">Hacker Roadmap BR — O roadmap definitivo para hacking ético.\nVisit: https://github.com/hacker-roadmap-br</span>',
};

function initTerminal() {
  const fab = document.getElementById('terminal-fab');
  const modal = document.getElementById('terminal-modal');
  const closeBtn = document.getElementById('terminal-close');
  const input = document.getElementById('terminal-input');
  const body = document.getElementById('terminal-body');

  fab.addEventListener('click', () => {
    modal.classList.add('open');
    input.focus();
    if (!body.innerHTML) {
      appendTerminal('<span class="t-success">Hacker Roadmap BR Terminal v1.0</span>');
      appendTerminal('<span class="t-info">Type "help" for available commands</span>');
      appendTerminal('');
    }
  });
  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const cmd = input.value.trim().toLowerCase();
      if (!cmd) return;
      appendTerminal(`<span style="color:var(--green)">root@hacker:~#</span> ${cmd}`);
      // go command
      if (cmd.startsWith('go ')) {
        const mod = cmd.slice(3);
        if (MODULES[mod]) {
          navigateTo(mod);
          appendTerminal(`<span class="t-success">Navigating to ${mod}...</span>`);
          modal.classList.remove('open');
        } else {
          appendTerminal(`<span class="t-error">Module '${mod}' not found. Use 'ls' to list modules.</span>`);
        }
      } else if (TERMINAL_COMMANDS[cmd]) {
        const result = TERMINAL_COMMANDS[cmd]();
        if (result) appendTerminal(result);
      } else {
        appendTerminal(`<span class="t-error">command not found: ${cmd}. Try 'help'</span>`);
      }
      input.value = '';
      body.scrollTop = body.scrollHeight;
    }
  });
}

function appendTerminal(html) {
  const body = document.getElementById('terminal-body');
  const line = document.createElement('div');
  line.innerHTML = html;
  body.appendChild(line);
  body.scrollTop = body.scrollHeight;
}

// ─────────────────────────────────────
// PROJECT CODE PREVIEWS
// ─────────────────────────────────────
const PROJECT_CODES = {
  portscanner: `import socket
import threading
from datetime import datetime

def scan_port(host, port, results):
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        sock.settimeout(1)
        result = sock.connect_ex((host, port))
        if result == 0:
            try:
                banner = sock.recv(1024).decode().strip()
            except:
                banner = ""
            results.append((port, banner))
        sock.close()
    except:
        pass

def port_scanner(host, start=1, end=1024):
    print(f"[*] Scanning {host} — {datetime.now()}")
    results = []
    threads = []
    for port in range(start, end+1):
        t = threading.Thread(target=scan_port, args=(host, port, results))
        t.start()
        threads.append(t)
    for t in threads:
        t.join()
    results.sort(key=lambda x: x[0])
    print(f"{'PORT':<8} {'STATE':<10} {'BANNER'}")
    for port, banner in results:
        print(f"{port:<8} {'OPEN':<10} {banner[:60]}")

if __name__ == "__main__":
    import sys
    target = sys.argv[1] if len(sys.argv) > 1 else "127.0.0.1"
    port_scanner(target)`,

  subdomainenum: `import dns.resolver
import concurrent.futures
import sys

def resolve_subdomain(domain, sub):
    target = f"{sub}.{domain}"
    try:
        answers = dns.resolver.resolve(target, 'A')
        ips = [str(r) for r in answers]
        return (target, ips)
    except:
        return None

def enum_subdomains(domain, wordlist_path):
    with open(wordlist_path) as f:
        subs = [line.strip() for line in f if line.strip()]
    print(f"[*] Enumerating {domain} with {len(subs)} subdomains")
    found = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=50) as executor:
        futures = {executor.submit(resolve_subdomain, domain, s): s for s in subs}
        for future in concurrent.futures.as_completed(futures):
            result = future.result()
            if result:
                print(f"[+] {result[0]} -> {', '.join(result[1])}")
                found.append(result)
    print(f"\\n[*] Found {len(found)} subdomains")
    return found

if __name__ == "__main__":
    domain = sys.argv[1] if len(sys.argv) > 1 else "example.com"
    wordlist = sys.argv[2] if len(sys.argv) > 2 else "subdomains.txt"
    enum_subdomains(domain, wordlist)`,

  reconauto: `#!/bin/bash
# Recon Automation Pipeline
TARGET=$1
OUTPUT="recon_$TARGET"
mkdir -p $OUTPUT

echo "[*] Starting recon for $TARGET"
echo "[+] Subdomain Enumeration..."
subfinder -d $TARGET -silent -o $OUTPUT/subs.txt
amass enum -passive -d $TARGET -o $OUTPUT/amass.txt
cat $OUTPUT/subs.txt $OUTPUT/amass.txt | sort -u > $OUTPUT/all_subs.txt

echo "[+] Probing alive hosts..."
cat $OUTPUT/all_subs.txt | httpx -silent -o $OUTPUT/alive.txt
echo "[*] Found $(wc -l < $OUTPUT/alive.txt) alive hosts"

echo "[+] Scanning with Nuclei..."
nuclei -l $OUTPUT/alive.txt -t cves/ -t exposures/ \
  -severity medium,high,critical \
  -o $OUTPUT/nuclei.txt -silent

echo "[+] Generating report..."
echo "# Recon Report: $TARGET" > $OUTPUT/report.md
echo "Date: $(date)" >> $OUTPUT/report.md
echo "Subdomains: $(wc -l < $OUTPUT/all_subs.txt)" >> $OUTPUT/report.md
echo "Alive: $(wc -l < $OUTPUT/alive.txt)" >> $OUTPUT/report.md
echo "\\n## Nuclei Findings" >> $OUTPUT/report.md
cat $OUTPUT/nuclei.txt >> $OUTPUT/report.md

echo "[*] Done! Report: $OUTPUT/report.md"`,
};

function showProjectCode(projectKey) {
  const code = PROJECT_CODES[projectKey];
  if (!code) return;
  document.getElementById('terminal-modal').classList.add('open');
  const body = document.getElementById('terminal-body');
  body.innerHTML = '';
  appendTerminal(`<span class="t-success">// ${projectKey}.py</span>`);
  appendTerminal(`<pre style="color:#a8ff78;font-size:11px;white-space:pre-wrap">${code}</pre>`);
  document.getElementById('terminal-input').focus();
}
window.showProjectCode = showProjectCode;
