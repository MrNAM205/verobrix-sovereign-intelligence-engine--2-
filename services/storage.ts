
import { Creditor, UserProfile, Template, IdentityProfile, InstrumentData, CallScript } from '../types';

export interface VaultDocument {
  id: string;
  type: string;
  name: string; // Filename or Document Name
  metadata: any; // The extracted JSON from Gemini
  dateUploaded: string;
}

const STORAGE_KEY = 'verobrix_vault_data';
const PROFILE_KEY = 'verobrix_user_profile';
const IDENTITY_KEY = 'verobrix_identity_profile';
const CREDITORS_KEY = 'verobrix_creditors';
const TEMPLATES_KEY = 'verobrix_templates';
const CLIPBOARD_KEY = 'verobrix_clipboard_instrument';
const SCRIPTS_KEY = 'verobrix_call_scripts';

const logStorageError = (error: unknown, operation: string) => {
  console.warn(`LocalStorage ${operation} failed. This may be due to browser privacy settings (Tracking Prevention). Some data may not be saved.`, error);
};

// --- Clipboard (Passing Data) ---
export const saveToClipboard = (data: InstrumentData) => {
  try {
    localStorage.setItem(CLIPBOARD_KEY, JSON.stringify(data));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};

export const getFromClipboard = (): InstrumentData | null => {
  try {
    const data = localStorage.getItem(CLIPBOARD_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    logStorageError(e, 'getItem');
    return null;
  }
};

export const clearClipboard = () => {
  try {
    localStorage.removeItem(CLIPBOARD_KEY);
  } catch (e) {
    logStorageError(e, 'removeItem');
  }
};

// --- Vault Storage ---
export const getDocumentsFromVault = (): VaultDocument[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    logStorageError(e, 'getItem');
    return [];
  }
};

export const saveDocumentToVault = async (docData: Omit<VaultDocument, 'id' | 'dateUploaded'>): Promise<VaultDocument> => {
  await new Promise(resolve => setTimeout(resolve, 600)); // Sim delay
  const newDoc: VaultDocument = { ...docData, id: crypto.randomUUID(), dateUploaded: new Date().toISOString() };
  try {
    const currentDocs = getDocumentsFromVault();
    currentDocs.push(newDoc);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDocs));
  } catch(e) {
    logStorageError(e, 'setItem');
  }
  return newDoc;
};

export const deleteDocumentFromVault = async (id: string) => {
  await new Promise(resolve => setTimeout(resolve, 300));
  try {
    const currentDocs = getDocumentsFromVault();
    const updatedDocs = currentDocs.filter(d => d.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedDocs));
  } catch(e) {
    logStorageError(e, 'setItem');
  }
};

// --- User Profile ---
export const getUserProfile = (): UserProfile | null => {
  try {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    logStorageError(e, 'getItem');
    return null;
  }
};

export const saveUserProfile = (profile: UserProfile) => {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};

export const clearUserProfile = () => {
  try {
    localStorage.removeItem(PROFILE_KEY);
  } catch (e) {
    logStorageError(e, 'removeItem');
  }
};

// --- Identity Profile ---
export const getIdentityProfile = (): IdentityProfile | null => {
  try {
    const data = localStorage.getItem(IDENTITY_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    logStorageError(e, 'getItem');
    return null;
  }
};

export const saveIdentityProfile = (profile: IdentityProfile) => {
  try {
    localStorage.setItem(IDENTITY_KEY, JSON.stringify(profile));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};

// --- Creditor Book ---
export const getCreditors = (): Creditor[] => {
  try {
    const data = localStorage.getItem(CREDITORS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    logStorageError(e, 'getItem');
    return [];
  }
};

export const saveCreditor = (creditor: Creditor) => {
  try {
    const list = getCreditors();
    list.unshift(creditor);
    localStorage.setItem(CREDITORS_KEY, JSON.stringify(list));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};

export const removeCreditor = (id: string) => {
  try {
    const list = getCreditors().filter(c => c.id !== id);
    localStorage.setItem(CREDITORS_KEY, JSON.stringify(list));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};

// --- Template Library ---
const DEFAULT_TEMPLATES: Template[] = [
  { id: 'tpl-1', name: 'Notice of Conditional Acceptance', description: 'Accept a presentment conditionally upon proof of claim.', systemInstruction: 'You are a Sovereign Legal Expert. Draft a formal Notice of Conditional Acceptance. Use authoritative, archaic commercial language.', userPromptTemplate: 'Draft a conditional acceptance for the following claim: {{claimDetails}}. Claimant: {{claimantName}}.', isCustom: false },
  { id: 'tpl-2', name: 'Affidavit of Truth', description: 'General affidavit to establish facts on the public record.', systemInstruction: 'You are a scribe for a Secured Party Creditor. Draft an Affidavit of Truth formatted with a Jurat.', userPromptTemplate: 'Draft an affidavit stating the following facts: {{facts}}.', isCustom: false },
  { id: 'tpl-3', name: 'Freedom of Information Act Request', description: 'Request specific agency records.', systemInstruction: 'You are a Transparency Advocate. Draft a precise FOIA request.', userPromptTemplate: 'Draft a FOIA request to {{agencyName}} regarding {{subject}}.', isCustom: false }
];

export const getTemplates = (): Template[] => {
  try {
    const saved = localStorage.getItem(TEMPLATES_KEY);
    const customTemplates = saved ? JSON.parse(saved) : [];
    return [...DEFAULT_TEMPLATES, ...customTemplates];
  } catch (e) {
    logStorageError(e, 'getItem');
    return DEFAULT_TEMPLATES;
  }
};

export const saveTemplate = (template: Template) => {
  try {
    const saved = localStorage.getItem(TEMPLATES_KEY);
    const list = saved ? JSON.parse(saved) : [];
    list.push(template);
    localStorage.setItem(TEMPLATES_KEY, JSON.stringify(list));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};

export const deleteCustomTemplate = (id: string) => {
  try {
    const saved = localStorage.getItem(TEMPLATES_KEY);
    if (!saved) return;
    const list = JSON.parse(saved) as Template[];
    const updated = list.filter(t => t.id !== id);
    localStorage.setItem(TEMPLATES_KEY, JSON.stringify(updated));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};

// --- TeleCounsel Scripts ---
const DEFAULT_SCRIPTS: CallScript[] = [
  { id: 'script-1', title: 'Debt Collector Validation', description: 'Initial contact script for third-party debt collectors...', tags: ['Debt', 'FDCPA', 'Collections'], steps: [ { label: 'Identify & Record', text: 'Before we proceed, I am the Authorized Representative...', guidance: 'If they say no, state: "Then I cannot proceed with this call." and hang up.' }, { label: 'Establish Authority', text: 'What is your full name, and do you have a license to collect debts in my state?', guidance: 'Write down their name and ID number immediately.' }, { label: 'Demand Verification', text: 'I dispute this debt in its entirety...', guidance: 'Do not admit the debt is yours. Use the phrase "alleged debt".' }, { label: 'Close Call', text: 'Until you provide that verification in writing, you are to cease all telephone communication...', guidance: 'Hang up immediately after stating this.' } ], objections: [ { trigger: 'We need payment now', response: 'I cannot tender payment on an unverified debt. That would be irresponsible.' }, { trigger: 'Are you refusing to pay?', response: 'I am not refusing. I am conditionally accepting your claim upon proof of verification.' }, { trigger: 'Verify your SSN', response: 'I do not give out private information over the unsecured telephone line.' } ] },
  { id: 'script-2', title: 'Credit Card Inquiry', description: 'Speaking to a bank representative regarding ledger accounting...', tags: ['Banking', 'Credit', 'Ledger'], steps: [ { label: 'Opening', text: 'Hello, I am calling regarding account ending in [Last 4]...', guidance: 'Be polite but firm. You are the beneficiary of the trust account.' }, { label: 'The Inquiry', text: 'I noticed a charge on [Date] for [Amount]...', guidance: 'This confuses standard reps, but establishes you know banking mechanics.' }, { label: 'Escalation', text: 'I understand you may not have access to that level of detail...', guidance: 'Standard CSRs strictly follow scripts. Move up the chain.' } ], objections: [ { trigger: 'I cannot transfer you', response: 'Please note on the account that I requested a supervisor and was denied.' }, { trigger: 'What is the issue?', response: 'The issue involves the accounting methodology used for this transaction.' } ] }
];

export const getCallScripts = (): CallScript[] => {
  try {
    const saved = localStorage.getItem(SCRIPTS_KEY);
    const custom = saved ? JSON.parse(saved) : [];
    return [...DEFAULT_SCRIPTS, ...custom];
  } catch (e) {
    logStorageError(e, 'getItem');
    return DEFAULT_SCRIPTS;
  }
};

export const saveCallScript = (script: CallScript) => {
  try {
    const saved = localStorage.getItem(SCRIPTS_KEY);
    const list = saved ? JSON.parse(saved) : [];
    list.push(script);
    localStorage.setItem(SCRIPTS_KEY, JSON.stringify(list));
  } catch (e) {
    logStorageError(e, 'setItem');
  }
};
