
import React, { useState, useEffect } from 'react';
import { 
  FileKey, 
  BrainCircuit, 
  PenTool, 
  Download, 
  Copy,
  Loader2,
  Info,
  ClipboardCheck,
  Search,
  Globe,
  Database,
  Archive
} from 'lucide-react';
import { draftUCC1Statement } from '../services/geminiService';
import { getIdentityProfile } from '../services/storage';
import { RegistryResult, UCCFilingData } from '../types';
import Tooltip from './Tooltip';

const UCCFiling: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'draft' | 'search' | 'filings'>('draft');
  
  // DRAFTING STATE
  const [formData, setFormData] = useState({
    securedParty: '',
    securedPartyAddress: '',
    debtorName: '',
    debtorAddress: '',
    collateralDescription: ''
  });
  const [generatedDoc, setGeneratedDoc] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);

  // SEARCH STATE
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<RegistryResult[]>([]);

  // MY FILINGS STATE
  const [savedFilings, setSavedFilings] = useState<UCCFilingData[]>([]);
  const [selectedFiling, setSelectedFiling] = useState<UCCFilingData | null>(null);

  useEffect(() => {
    const profile = getIdentityProfile();
    if (profile) {
      setHasProfile(true);
    }
    // Load saved filings
    const storedFilings = localStorage.getItem('ucc_filings');
    if (storedFilings) {
      setSavedFilings(JSON.parse(storedFilings));
    }
  }, []);

  const handleAutoFill = () => {
    const profile = getIdentityProfile();
    if (profile) {
      setFormData(prev => ({
        ...prev,
        securedParty: profile.livingName || prev.securedParty,
        securedPartyAddress: profile.mailingAddress || prev.securedPartyAddress,
        debtorName: profile.legalName || prev.debtorName,
        debtorAddress: profile.mailingAddress || prev.debtorAddress
      }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedDoc('');
    try {
      const text = await draftUCC1Statement(formData);
      setGeneratedDoc(text || '');

      // Save the new filing
      const newFiling: UCCFilingData = {
        id: new Date().toISOString(),
        debtorName: formData.debtorName,
        securedParty: formData.securedParty,
        filingDate: new Date().toLocaleDateString(),
        generatedDoc: text || ''
      };
      const updatedFilings = [...savedFilings, newFiling];
      setSavedFilings(updatedFilings);
      localStorage.setItem('ucc_filings', JSON.stringify(updatedFilings));

    } catch (e) {
      console.error(e);
      // You could add a notify() call here for errors
    } finally {
      setIsGenerating(false);
    }
  };
  
  const viewFiling = (filing: UCCFilingData) => {
    setSelectedFiling(filing);
    setActiveTab('draft'); // Switch to draft tab to use its previewer
    setGeneratedDoc(filing.generatedDoc);
  }

  const handleRegistrySearch = () => {
    if (!searchQuery) return;
    setIsSearching(true);
    setSearchResults([]);
    // ... (rest of the search logic is mock, remains unchanged)
    setTimeout(() => {
      const mockResults: RegistryResult[] = [ { fileNumber: `2024-${Math.floor(Math.random() * 1000000)}`, debtor: searchQuery.toUpperCase(), securedParty: searchQuery.replace(/ /g, ": ") || "John: Doe", dateFiled: new Date().toLocaleDateString(), status: 'Perfected', collateralSummary: "All assets, land, and personal property, including fixtures and extracted collateral." }, { fileNumber: `2019-${Math.floor(Math.random() * 1000000)}`, debtor: searchQuery.toUpperCase(), securedParty: "UNKNOWN BANK NA", dateFiled: "2019-05-12", status: 'Lapsed', collateralSummary: "2019 Honda Civic VIN# 1HG..." } ];
      setSearchResults(mockResults);
      setIsSearching(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <FileKey className="w-8 h-8 text-blue-500" />
            UCC-1 Commercial Registry
          </h2>
          <p className="text-slate-400 mt-1">
            Draft filings, manage your records, and search the simulated public registry.
          </p>
        </div>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
           <button onClick={() => setActiveTab('draft')} className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'draft' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}> <PenTool className="w-4 h-4" /> Drafter </button>
           <button onClick={() => setActiveTab('filings')} className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'filings' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}> <Archive className="w-4 h-4" /> My Filings </button>
           <button onClick={() => setActiveTab('search')} className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'search' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}> <Search className="w-4 h-4" /> Registry Search </button>
        </div>
      </div>

      {activeTab === 'draft' && (
        <div className="flex flex-col lg:flex-row gap-8 flex-1">
          <div className="w-full lg:w-1/3 space-y-6">
            <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4 relative overflow-hidden">
               {isGenerating && ( <div className="absolute inset-0 bg-slate-900/90 z-10 flex flex-col items-center justify-center"> <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-3" /> <span className="text-blue-400 font-mono text-sm">Thinking (Gemini)...</span> <span className="text-slate-500 text-xs mt-1">Defining Collateral Scope</span> </div> )}
               {hasProfile && !isGenerating && ( <button onClick={handleAutoFill} className="absolute top-6 right-6 text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded flex items-center gap-1 hover:bg-blue-900/50 border border-blue-500/20 transition-colors z-20"> <ClipboardCheck className="w-3 h-3" /> Auto-fill </button> )}

              <div>
                <Tooltip text="The Secured Party is the holder of the security interest. In sovereign constructs, this is typically the living man/woman.">
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Secured Party (You)</label>
                </Tooltip>
                <input type="text" name="securedParty" value={formData.securedParty} onChange={handleChange} placeholder="John Henry: Doe" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Secured Party Address</label>
                <input type="text" name="securedPartyAddress" value={formData.securedPartyAddress} onChange={handleChange} placeholder="123 Freedom Blvd" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-blue-500 focus:outline-none" />
              </div>
              
              <div className="pt-4 border-t border-slate-800">
                 <Tooltip text="The Debtor is the transmitting utility or legal fiction (e.g., the 'strawman') whose property is subject to the security interest. Often the name in ALL CAPS.">
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Debtor Name (Strawman)</label>
                </Tooltip>
                <input type="text" name="debtorName" value={formData.debtorName} onChange={handleChange} placeholder="JOHN HENRY DOE" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Debtor Address</label>
                <input type="text" name="debtorAddress" value={formData.debtorAddress} onChange={handleChange} placeholder="123 Corp St, State, Zip" className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-blue-500 focus:outline-none" />
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Tooltip text="Describe the property covered by the security interest. Be specific or broad. For sovereign filings, this often includes 'all property, real and personal, tangible and intangible.'">
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Collateral Description</label>
                </Tooltip>
                <textarea name="collateralDescription" value={formData.collateralDescription} onChange={handleChange} placeholder="Leave empty for AI to draft comprehensive collateral..." className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-blue-500 focus:outline-none h-24 resize-none" />
              </div>

              <button onClick={handleGenerate} disabled={isGenerating || !formData.securedParty} className="w-full mt-4 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"> <BrainCircuit className="w-4 h-4" /> {selectedFiling ? 'Re-Generate' : 'Draft & Save Filing'} </button>
            </div>
          </div>
          <div className="flex-1 flex flex-col h-[600px] lg:h-auto bg-slate-900/50 rounded-lg p-4 lg:p-8 overflow-hidden relative border border-slate-800">
            <div className="absolute top-0 left-0 right-0 h-12 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">UCC-1 Preview {selectedFiling ? `(Viewing: ${selectedFiling.id.substring(0,8)}...)` : ''}</span>
              <div className="flex gap-2"> <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400" title="Copy"> <Copy className="w-4 h-4" /> </button> <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400" title="Download PDF"> <Download className="w-4 h-4" /> </button> </div>
            </div>
            <div className="mt-8 flex-1 overflow-y-auto">
              {generatedDoc ? ( <div className="bg-white text-black p-12 shadow-2xl min-h-[800px] w-full max-w-[800px] mx-auto font-serif text-sm leading-relaxed whitespace-pre-wrap selection:bg-blue-200 selection:text-black"> {generatedDoc} </div> ) : ( <div className="h-full flex flex-col items-center justify-center text-slate-600 select-none"> <FileKey className="w-16 h-16 mb-4 opacity-20" /> <p>Draft your financing statement to perfect your security interest.</p> <p className="text-xs mt-2 text-slate-500">The AI will expand on your collateral description.</p> </div> )}
            </div>
          </div>
        </div>
      )}
      
      {activeTab === 'filings' && (
        <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 p-6 flex flex-col animate-in fade-in duration-300">
            <h3 className="text-lg font-bold text-white mb-4">My Saved Filings</h3>
            <div className="flex-1 overflow-y-auto">
                {savedFilings.length === 0 ? (
                    <div className="text-center text-slate-500 py-12">
                        <p>No UCC filings have been generated yet.</p>
                        <button onClick={() => setActiveTab('draft')} className="mt-4 text-blue-400 hover:text-blue-300 font-medium">Draft a new filing</button>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {savedFilings.map(filing => (
                            <div key={filing.id} className="bg-slate-800/50 p-4 rounded-lg flex justify-between items-center hover:bg-slate-800 transition-colors">
                                <div>
                                    <p className="font-mono text-blue-400 text-sm">{filing.debtorName}</p>
                                    <p className="text-xs text-slate-500 mt-1">Filed by {filing.securedParty} on {filing.filingDate}</p>
                                </div>
                                <button onClick={() => viewFiling(filing)} className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs font-medium">View Document</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
      )}

      {activeTab === 'search' && (
        <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 p-6 flex flex-col">
           <div className="max-w-2xl mx-auto w-full text-center mb-8"> <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg mb-6 text-sm text-blue-300"> <Globe className="w-5 h-5 mx-auto mb-2 text-blue-500" /> <p><strong>Note:</strong> This is a simulation for educational purposes. Real UCC searches require specific state portal access.</p> </div> <div className="relative"> <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleRegistrySearch()} placeholder="Enter Debtor Name (e.g. JOHN DOE) or File Number" className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 pl-12 text-slate-200 focus:border-blue-500 focus:outline-none" /> <Database className="absolute left-4 top-4 w-5 h-5 text-slate-500" /> <button onClick={handleRegistrySearch} disabled={isSearching || !searchQuery} className="absolute right-2 top-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-sm font-medium disabled:opacity-50"> {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Search Registry'} </button> </div> </div>
           <div className="flex-1 overflow-y-auto max-w-4xl mx-auto w-full space-y-4">
             {searchResults.map((result, idx) => ( <div key={idx} className="bg-slate-950 border border-slate-800 rounded-lg p-4 hover:border-blue-500/30 transition-all animate-in slide-in-from-bottom-2"> <div className="flex justify-between items-start mb-3"> <div> <div className="flex items-center gap-2 mb-1"> <h3 className="font-bold text-slate-200">{result.debtor}</h3> <span className={`text-[10px] uppercase px-2 py-0.5 rounded border ${result.status === 'Perfected' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}> {result.status} </span> </div> <p className="text-xs text-slate-500 font-mono">File #: {result.fileNumber} • Filed: {result.dateFiled}</p> </div> <div className="text-right"> <span className="text-xs text-slate-500 uppercase block">Secured Party</span> <span className="text-sm text-blue-400 font-medium">{result.securedParty}</span> </div> </div> <div className="p-3 bg-slate-900 rounded text-xs text-slate-400"> <span className="font-bold text-slate-500 uppercase block mb-1">Collateral Summary</span> {result.collateralSummary} </div> </div> ))}
             {!isSearching && searchResults.length === 0 && searchQuery && ( <div className="text-center text-slate-500 mt-12"> <p>Perform a search to inspect the registry ledger.</p> </div> )}
           </div>
        </div>
      )}
    </div>
  );
};

export default UCCFiling;
