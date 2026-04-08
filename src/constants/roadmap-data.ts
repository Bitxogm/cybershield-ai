import { 
  Shield, 
  Search, 
  Fingerprint, 
  Terminal, 
  Wifi, 
  Database, 
  Lock, 
  FileSearch,
  Book,
  Code2,
  Trophy,
  Activity
} from "lucide-react"

export const COMPLETED_LABS = [
  {
    id: "friendly3",
    name: "Friendly3",
    platform: "HackMyVM",
    difficulty: "Easy",
    techniques: ["FTP anónimo", "hydra SSH brute force", "juan:alexis", "blue:cookie"],
    flags: { root: "flag{...}" },
    type: "linux"
  },
  {
    name: "Yuan113",
    id: "yuan113",
    platform: "HackMyVM",
    difficulty: "Beginner",
    techniques: ["SNMP UDP 161", "snmpwalk credenciales", "bash array injection", "exec_[0]"],
    type: "linux"
  },
  {
    name: "Yuan112",
    id: "yuan112",
    platform: "HackMyVM",
    difficulty: "Easy",
    techniques: ["XXE path traversal ofuscado", "GECOS parcial", "Python itertools 3844 combos", "arbitrary file write"],
    type: "linux"
  },
  {
    name: "Injection",
    id: "injection",
    platform: "DockerLabs",
    difficulty: "Easy",
    techniques: ["SQLi manual OR 1=1-- -", "dylan:KJSDFG789FGSDF78", "SUID /usr/bin/env"],
    type: "linux"
  },
  {
    name: "Upload",
    id: "upload",
    platform: "DockerLabs",
    difficulty: "Easy",
    techniques: ["File upload sin restricciones", "webshell PHP", "pentestmonkey reverse shell", "sudo env"],
    type: "linux"
  },
  {
    name: "GameShell3",
    id: "gameshell3",
    platform: "HackMyVM",
    difficulty: "Beginner",
    techniques: ["ttyd buscaminas terminal", "SSH skr:skrampy1", "dd offset RIFF", "DTMF decode *#*#660930334#*#*"],
    flags: { user: "scrampy1", root: "flag{root-f0cc428ad5cb90aebdfc7aa4e778b2cc}" },
    type: "linux"
  },
  {
    name: "Microchoft",
    id: "microchoft",
    platform: "HackMyVM",
    difficulty: "Intermediate",
    techniques: ["Windows 7 SP1", "nmap --script vuln", "MS17-010 EternalBlue", "Metasploit meterpreter"],
    flags: { admin: "ff4ad2daf333183677e02bf8f67d4dca", user: "13e624146d31ea232c850267c2745caa" },
    type: "windows"
  },
  {
    name: "FirstHacking",
    id: "firsthacking",
    platform: "DockerLabs",
    difficulty: "Easy",
    techniques: ["vsftpd 2.3.4", "CVE-2011-2523", "Metasploit backdoor"],
    type: "linux"
  }
];

export const PENDING_LABS = [
  {
    name: "Logan",
    id: "logan",
    platform: "HackMyVM",
    difficulty: "Easy",
    techniques: ["LFI path traversal ofuscado", "SMTP Log Poisoning", "vim escalada"],
    status: "pending",
    type: "linux"
  },
  {
    name: "Zero",
    id: "zero",
    platform: "HackMyVM",
    difficulty: "Easy",
    techniques: ["Windows Server 2016 DC", "MS17-010 EternalBlue", "Active Directory"],
    status: "pending",
    type: "windows"
  }
];

export const PROGRESS_AREAS = [
  { name: "Reconocimiento", value: 85, icon: Search },
  { name: "Enumeración", value: 70, icon: Fingerprint },
  { name: "Explotación Web", value: 75, icon: Shield },
  { name: "Explotación Sistema", value: 80, icon: Terminal },
  { name: "Post-Explotación Linux", value: 80, icon: Activity },
  { name: "Post-Explotación Windows", value: 60, icon: Lock },
  { name: "Forense/Steganografía", value: 40, icon: FileSearch },
  { name: "Active Directory", value: 10, icon: Database },
];

export const ARSENAL_TOOLS = [
  { name: "nmap", description: "Escaneo de puertos y enumeración de servicios", command: "nmap -p- -sS -sC -sV --min-rate 5000 <IP>" },
  { name: "hydra", description: "Ataque de fuerza bruta para servicios", command: "hydra -l <user> -P /usr/share/wordlists/rockyou.txt ssh://<IP>" },
  { name: "gobuster", description: "Enumeración de directorios y subdominios", command: "gobuster dir -u http://<IP> -w /usr/share/wordlists/dirb/common.txt" },
  { name: "sqlmap", description: "Detección y explotación de SQLi", command: "sqlmap -u 'http://<IP>/page.php?id=1' --batch --dbs" },
  { name: "metasploit", description: "Framework de explotación avanzado", command: "msfconsole -q" },
  { name: "netcat", description: "Navaja suiza de redes / Reverse shells", command: "nc -lvnp 4444" },
];

export const ROADMAP_PHASES = [
  {
    id: "phase1",
    title: "Fase 1: Fundamentos y Reconocimiento",
    techniques: ["Nmap avanzado", "Arp-scan", "Gobuster/Wfuzz", "Reconocimiento Pasivo"],
    status: "completed"
  },
  {
    id: "phase2",
    title: "Fase 2: Enumeración y Explotación Web",
    techniques: ["SQLi Manual/Sqlmap", "XXE", "LFI/RFI", "File Upload Bypass", "SMTP Log Poisoning"],
    status: "in-progress"
  },
  {
    id: "phase3",
    title: "Fase 3: Explotación de Sistemas y Redes",
    techniques: ["EternalBlue", "Backdoors conocidos", "Buffer Overflow básico", "Reverse Shells"],
    status: "in-progress"
  },
  {
    id: "phase4",
    title: "Fase 4: Post-Explotación y Escalada",
    techniques: ["SUID/Sudo Linux", "GTFOBins", "Meterpreter Windows", "UAC Bypass"],
    status: "in-progress"
  },
  {
    id: "phase5",
    title: "Fase 5: Active Directory y Windows Server",
    techniques: ["AS-REP Roasting", "Kerberoasting", "BloodHound", "Evil-WinRM", "Impacket"],
    status: "upcoming"
  }
];

export const LIBRARY_RESOURCES = {
  ctf: ["HackMyVM", "DockerLabs", "TryHackMe", "HackTheBox", "VulnHub", "PentesterLab"],
  tools: ["GTFOBins", "PayloadsAllTheThings", "RevShells.com", "CrackStation", "CyberChef", "dCode.fr", "dtmf.netlify.app"],
  refs: ["OWASP Top 10", "CVE Details", "Exploit-DB", "MITRE ATT&CK", "NVD NIST"],
  certs: [
    { name: "eJPT", desc: "eLearnSecurity Junior Penetration Tester", prep: "2-3 meses", cost: "~200€" },
    { name: "CompTIA Linux+", desc: "Fundamentos de administración Linux", prep: "1-2 meses", cost: "..." },
    { name: "OSCP", desc: "Offensive Security Certified Professional", prep: "6+ meses", cost: "~1500€" }
  ]
};
