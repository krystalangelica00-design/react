export interface CaseDigest {
  id: string;
  createdAt: string;
  updatedAt: string;
  
  // I. Case Title
  caseTitle: string;
  mainParties: string;
  
  // II. Citation/G.R. Number / Date
  grNumber: string;
  court: string;
  date: string;
  
  // III. Nature of the Case
  natureOfCase: string;
  legalIssueType: string;
  
  // IV. Facts of the Case
  factsOfCase: string;
  
  // V. Issues
  issues: string[];
  
  // VI. Ruling/Held
  ruling: string;
  
  // VII. Reasoning / Ratio Decidendi
  reasoning: string;
  legalBases: string[];
  
  // VIII. Doctrine / Legal Principle
  doctrine: string;
  
  // IX. Disposition
  disposition: string;
  
  // X. Personal Insight / Case Analysis
  personalInsight: string;
  
  // XI. References
  references: string[];
}

export interface CaseDigestFormData extends Omit<CaseDigest, 'id' | 'createdAt' | 'updatedAt'> {}

export const LEGAL_ISSUE_TYPES = [
  'Breach of contract (tour package, booking, etc.)',
  'Damages due to negligence (guest injury, theft, property loss)',
  'Labor dispute (hotel management and employee)',
  'Consumer rights (misleading promotions, overbooking)',
  'Regulatory violation (DOT accreditation, permits)',
  'Other'
] as const;

export const COMMON_LEGAL_BASES = [
  'Civil Code (Contracts and Obligations, Damages, Negligence)',
  'Labor Code (Employee rights, just causes for dismissal)',
  'Consumer Act of the Philippines (R.A. 7394)',
  'Tourism Act of 2009 (R.A. 9593)',
  'DOT and LGU regulations',
  'Other'
] as const;
