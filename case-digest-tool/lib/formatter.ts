import { CaseDigest } from '@/types/case-digest';

export function formatCaseDigest(digest: CaseDigest): string {
  return `
═══════════════════════════════════════════════════════════════
                    CASE DIGEST
═══════════════════════════════════════════════════════════════

I. CASE TITLE
${digest.caseTitle}
Main Parties: ${digest.mainParties}

II. CITATION/G.R. NUMBER / DATE
G.R. No.: ${digest.grNumber}
Court: ${digest.court}
Date: ${digest.date}

III. NATURE OF THE CASE
${digest.natureOfCase}

Legal Issue Type: ${digest.legalIssueType}

IV. FACTS OF THE CASE
${digest.factsOfCase}

V. ISSUES
${digest.issues.map((issue, index) => `${index + 1}. ${issue}`).join('\n')}

VI. RULING/HELD
${digest.ruling}

VII. REASONING / RATIO DECIDENDI
${digest.reasoning}

Legal Bases Applied:
${digest.legalBases.map((basis, index) => `${index + 1}. ${basis}`).join('\n')}

VIII. DOCTRINE / LEGAL PRINCIPLE
${digest.doctrine}

IX. DISPOSITION
${digest.disposition}

X. PERSONAL INSIGHT / CASE ANALYSIS
${digest.personalInsight}

XI. REFERENCES
${digest.references.map((ref, index) => `${index + 1}. ${ref}`).join('\n')}

═══════════════════════════════════════════════════════════════
Generated on: ${new Date().toLocaleDateString('en-US', { 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})}
═══════════════════════════════════════════════════════════════
`.trim();
}

export function exportToJSON(digest: CaseDigest): string {
  return JSON.stringify(digest, null, 2);
}

export function downloadAsFile(content: string, filename: string, type: string = 'text/plain'): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
