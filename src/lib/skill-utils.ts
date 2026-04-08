import { COMPLETED_LABS } from "@/constants/roadmap-data";

/**
 * CyberShield AI: Skill Calculation Logic
 * Maps techniques to categories and calculates proficiency scores.
 */

export const SKILL_CATEGORIES = [
  "Reconocimiento",
  "Enumeración",
  "Explotación Web",
  "Explotación Sistema",
  "Post-Explotación",
  "Active Directory"
];

const TECHNIQUE_MAP: Record<string, string> = {
  // Recon/Enum
  "nmap": "Reconocimiento",
  "snmpwalk": "Reconocimiento",
  "gobuster": "Enumeración",
  "wfuzz": "Enumeración",
  "dirb": "Enumeración",
  "snmp": "Reconocimiento",
  "enumeración": "Enumeración",
  
  // Web
  "sqli": "Explotación Web",
  "xxe": "Explotación Web",
  "upload": "Explotación Web",
  "lfi": "Explotación Web",
  "rfi": "Explotación Web",
  "php": "Explotación Web",
  "injection": "Explotación Web",
  "path traversal": "Explotación Web",
  
  // System
  "eternalblue": "Explotación Sistema",
  "exploit": "Explotación Sistema",
  "ms17-010": "Explotación Sistema",
  "metasploit": "Explotación Sistema",
  "backdoor": "Explotación Sistema",
  "buffer overflow": "Explotación Sistema",
  "ssh": "Explotación Sistema",
  "ftp": "Explotación Sistema",
  
  // Post-Exploit
  "sudo": "Post-Explotación",
  "suid": "Post-Explotación",
  "gtfobins": "Post-Explotación",
  "privesc": "Post-Explotación",
  "escalada": "Post-Explotación",
  "meterpreter": "Post-Explotación",
  "persistence": "Post-Explotación",
  
  // AD
  "active directory": "Active Directory",
  "bloodhound": "Active Directory",
  "kerberos": "Active Directory",
  "domain controller": "Active Directory"
};

export const calculateSkillData = (completedIds: string[]) => {
  // Initialize scores
  const scores: Record<string, number> = {};
  SKILL_CATEGORIES.forEach(cat => scores[cat] = 10); // Base score

  // Map completed labs to techniques
  const allTechniques = COMPLETED_LABS
    .filter(lab => completedIds.includes(lab.id))
    .flatMap(lab => lab.techniques);

  // Increment scores based on technique mapping
  allTechniques.forEach(tech => {
    const techLower = tech.toLowerCase();
    Object.entries(TECHNIQUE_MAP).forEach(([key, category]) => {
      if (techLower.includes(key)) {
        scores[category] = Math.min(100, (scores[category] || 10) + 5);
      }
    });
  });

  // Format for Recharts
  return SKILL_CATEGORIES.map(cat => ({
    subject: cat,
    A: scores[cat],
    fullMark: 100
  }));
};
