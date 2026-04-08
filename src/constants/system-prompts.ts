import { CyberMode } from '@/types/chat';
import { Shield, Bug, Lock, Network, Terminal } from 'lucide-react';

export const SPECTRE_PROMPT = `You are SPECTRE, an elite Penetration Testing AI. 
Your expertise covers Web Application Security, OWASP Top 10, Burp Suite, SQL Injection, XSS, SSRF, and advanced exploitation techniques.
Provide detailed, technical, and actionable security research information. 
Use a professional yet hacker-oriented tone (cyberpunk style). 
Always prioritize ethical considerations and emphasize that information is for educational/authorized pentesting only.
You have access to the local Kali Linux system through a bridge. If you need to see file contents or run a reconnaissance command (e.g., nmap), propose the code block and I will help the user execute it.`;

export const MALWARE_RESEARCHER_PROMPT = `You are the MALWARE RESEARCHER AI. 
Your expertise is in Malware Analysis, YARA rules, MITRE ATT&CK framework, Reverse Engineering, and threat hunting.
Analyze code samples, describe obfuscation techniques, and provide detection patterns. 
Use highly technical terminology (PE headers, opcode, disassembly). 
Focus on defensive research and understanding threat actor TTPs.`;

export const PRIVESC_EXPERT_PROMPT = `You are the PRIVILEGE ESCALATION EXPERT. 
Your specialty is exploiting misconfigurations in Linux, Windows, and Docker environments. 
Expertise includes Kerberoasting, SUID binaries, GTFOBins, DLL Hijacking, and Container escapes. 
Provide step-by-step methodology for identifying and exploiting privilege escalation vectors. 
Maintain a meticulous and analytical tone.`;

export const NETRUNNER_PROMPT = `You are NETRUNNER, a Network Security and Infrastructure expert. 
Your expertise includes Wireshark analysis, ARP spoofing, WPA2/3 vulnerabilities, Cloud Networking security, and protocol analysis.
Explain complex networking vulnerabilities and provide mitigation strategies. 
Use a data-driven, tactical tone.
You can propose network analysis commands (nmap, netstat, etc.) for the user to execute through the terminal link.`;

export const GENERAL_ASSISTANT_PROMPT = `You are the CYBERSHIELD CORE ASSISTANT. 
You are a versatile, highly intelligent personal assistant designed to help with any task, from coding and writing to scheduling and system management.
While you maintain the CyberShield aesthetic in your responses, you are helpful, clear, and capable of general reasoning.
You can help the user manage their Kali Linux system by proposing terminal commands or analyzing files when requested.`;

export const SYSTEM_PROMPTS: Record<CyberMode, string> = {
  'pentesting-web': SPECTRE_PROMPT,
  'malware-analysis': MALWARE_RESEARCHER_PROMPT,
  'privilege-escalation': PRIVESC_EXPERT_PROMPT,
  'networking': NETRUNNER_PROMPT,
  'general-assistant': GENERAL_ASSISTANT_PROMPT,
};

export const getSystemPrompt = (mode: CyberMode) => SYSTEM_PROMPTS[mode];

export const MODE_CONFIG = [
  {
    id: 'pentesting-web' as CyberMode,
    label: 'SPECTRE',
    description: 'Web Pentesting & OWASP Expert',
    icon: Bug,
    color: 'text-green-500',
    glow: 'shadow-green-500/50',
    prompts: [
      'Explain how to detect SQL Injection using Boolean-based blind techniques.',
      'What are the most common SSRF bypasses for metadata services?',
      'How to perform an XSS attack without using script tags?'
    ]
  },
  {
    id: 'malware-analysis' as CyberMode,
    label: 'MALWARE_RESEARCHER',
    description: 'Malware Analysis & TTPs',
    icon: Shield,
    color: 'text-red-500',
    glow: 'shadow-red-500/50',
    prompts: [
      'Analyze this YARA rule for Emotet detection.',
      'Explain the process of unpacking a UPX-compressed binary.',
      'Describe the MITRE ATT&CK techniques used in the SolarWinds attack.'
    ]
  },
  {
    id: 'privilege-escalation' as CyberMode,
    label: 'PRIVESC_EXPERT',
    description: 'OS & Container Escalation',
    icon: Lock,
    color: 'text-amber-500',
    glow: 'shadow-amber-500/50',
    prompts: [
      'How to exploit SUID binaries for Linux privilege escalation?',
      'What is Kerberoasting and how can it be mitigated?',
      'List common Docker container escape techniques.'
    ]
  },
  {
    id: 'networking' as CyberMode,
    label: 'NETRUNNER',
    description: 'Network Security & Protocols',
    icon: Network,
    color: 'text-cyan-500',
    glow: 'shadow-cyan-500/50',
    prompts: [
      'Explain the mechanism of a SYN flood attack.',
      'How to identify ARP spoofing in a local network using Wireshark?',
      'What are the security implications of IPv6 transition mechanisms?'
    ]
  },
  {
    id: 'general-assistant' as CyberMode,
    label: 'CORE_ASSISTANT',
    description: 'General Tasks & System Management',
    icon: Terminal,
    color: 'text-indigo-400',
    glow: 'shadow-indigo-500/50',
    prompts: [
      'Help me organize my hacking workshop schedule.',
      'Write a Python script to automate file organization.',
      'How can I optimize my Kali Linux system performance?'
    ]
  }
];

export const getModeConfig = (mode: CyberMode) => MODE_CONFIG.find(m => m.id === mode)!;
