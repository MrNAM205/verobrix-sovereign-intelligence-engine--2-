
import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  PenTool, 
  Download, 
  Copy,
  Loader2,
  ClipboardCheck,
  Feather
} from 'lucide-react';
import { generateAffidavit } from '../services/geminiService';
import { getIdentityProfile } from '../services/storage';

const StatusCorrection: React.FC = () => {
  const [formData, setFormData] = useState({
    legalName: '',
    livingName: '',
    dob: '',
    jurisdiction: ''
  });
  const [signerName, setSignerName] = useState('');
  const [generatedDoc, setGeneratedDoc] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);

  useEffect(() => {
    const profile = getIdentityProfile();
    if (profile && (profile.legalName || profile.livingName)) {
      setHasProfile(true);
    }
  }, []);

  const handleAutoFill = () => {
    const profile = getIdentityProfile();
    if (profile) {
      // Simple logic to guess state from address if possible, otherwise leave blank
      let extractedState = '';
      if (profile.mailingAddress) {
        // Very basic attempt to find state (last 2 chars or words before zip)
        // This is just a helper, user can edit
      }

      setFormData(prev => ({
        ...prev,
        legalName: profile.legalName || prev.legalName,
        livingName: profile.livingName || prev.livingName,
        dob: profile.dateOfBirth || prev.dob,
        jurisdiction: prev.jurisdiction // Keep existing if typed, or user fills manually
      }));
      setSignerName(profile.livingName || '');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const text = await generateAffidavit(formData);
      setGeneratedDoc(text || '');
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSign = () => {
    if (!generatedDoc || !signerName) return;
    const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const signatureBlock = `\n\nFURTHER AFFIANT SAYETH NAUGHT.\n\nEXECUTED on this ${date}.\n\nBy: ___________________________________\n    ${signerName}, Authorized Representative\n    All Rights Reserved, Without Prejudice (UCC 1-308)`;
    
    setGeneratedDoc(prev => prev + signatureBlock);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full">
      <div className="w-full lg:w-1/3 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Scale className="w-8 h-8 text-emerald-500" />
            Status Correction
          </h2>
          <p className="text-slate-400 mt-2">
            Generate an Affidavit of Status to rebut the presumption of corporate personhood.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4 relative">
          {hasProfile && (
            <button 
              onClick={handleAutoFill}
              className="absolute top-6 right-6 text-xs bg-emerald-900/30 text-emerald-400 px-2 py-1 rounded flex items-center gap-1 hover:bg-emerald-900/50 border border-emerald-500/20 transition-colors"
            >
              <ClipboardCheck className="w-3 h-3" /> Auto-fill
            </button>
          )}

          <div>
            <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Legal Name (ALL CAPS)</label>
            <input 
              type="text"
              name="legalName"
              value={formData.legalName}
              onChange={handleChange}
              placeholder="JOHN HENRY DOE"
              className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Living Name (Upper & Lower)</label>
            <input 
              type="text"
              name="livingName"
              value={formData.livingName}
              onChange={handleChange}
              placeholder="John Henry: of the family Doe"
              className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Date of Birth</label>
            <input 
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Jurisdiction / State</label>
            <input 
              type="text"
              name="jurisdiction"
              value={formData.jurisdiction}
              onChange={handleChange}
              placeholder="State of Alabama / Alabama Republic"
              className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating || !formData.legalName}
            className="w-full mt-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {isGenerating ? <Loader2 className="animate-spin w-4 h-4"/> : <PenTool className="w-4 h-4" />}
            Generate Affidavit
          </button>

          {/* Signing Section */}
          {generatedDoc && (
             <div className="pt-6 mt-6 border-t border-slate-800">
               <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Signer Name</label>
               <div className="flex gap-2">
                 <input 
                   type="text"
                   value={signerName}
                   onChange={(e) => setSignerName(e.target.value)}
                   placeholder="Signer Name"
                   className="flex-1 bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
                 />
                 <button 
                   onClick={handleSign}
                   disabled={!signerName}
                   className="px-4 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded border border-slate-700 hover:border-emerald-500/50 transition-colors disabled:opacity-50"
                 >
                   <Feather className="w-4 h-4" />
                 </button>
               </div>
             </div>
          )}
        </div>
      </div>

      {/* Paper View */}
      <div className="flex-1 flex flex-col h-[600px] lg:h-auto bg-slate-900/50 rounded-lg p-4 lg:p-8 overflow-hidden relative border border-slate-800">
        <div className="absolute top-0 left-0 right-0 h-12 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Document Preview</span>
          <div className="flex gap-2">
            <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400" title="Copy">
              <Copy className="w-4 h-4" />
            </button>
            <button className="p-1.5 hover:bg-slate-800 rounded text-slate-400" title="Download PDF">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex-1 overflow-y-auto">
          {generatedDoc ? (
            <div className="bg-white text-black p-12 shadow-2xl min-h-[800px] w-full max-w-[800px] mx-auto font-serif text-sm leading-relaxed whitespace-pre-wrap selection:bg-emerald-200 selection:text-black">
              {generatedDoc}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 select-none">
              <Scale className="w-16 h-16 mb-4 opacity-20" />
              <p>Fill the form to generate your Status Correction Affidavit.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatusCorrection;
