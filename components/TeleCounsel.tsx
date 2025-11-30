
import React, { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  MessageSquare, 
  ShieldAlert, 
  Play, 
  Plus, 
  Loader2, 
  ChevronRight,
  ChevronLeft,
  X
} from 'lucide-react';
import { CallScript, NotifyFn } from '../types';
import { getCallScripts, saveCallScript } from '../services/storage';
import { generateCallScript } from '../services/geminiService';

interface TeleCounselProps {
  notify?: NotifyFn;
}

const TeleCounsel: React.FC<TeleCounselProps> = ({ notify }) => {
  const [scripts, setScripts] = useState<CallScript[]>([]);
  const [activeScript, setActiveScript] = useState<CallScript | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    setScripts(getCallScripts());
  }, []);

  const handleGenerate = async () => {
    if (!customPrompt) return;
    setIsGenerating(true);
    try {
      const newScript = await generateCallScript(customPrompt);
      newScript.id = crypto.randomUUID();
      saveCallScript(newScript);
      setScripts(getCallScripts());
      setActiveScript(newScript);
      setStepIndex(0);
      setCustomPrompt('');
      notify?.('success', 'Tactical script generated.');
    } catch (e) {
      notify?.('error', 'Failed to generate script. Try a simpler prompt.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectScript = (script: CallScript) => {
    setActiveScript(script);
    setStepIndex(0);
  };

  const nextStep = () => {
    if (activeScript && stepIndex < activeScript.steps.length - 1) {
      setStepIndex(stepIndex + 1);
    }
  };

  const prevStep = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full">
      {/* Sidebar / Generator */}
      <div className="w-full lg:w-1/3 flex flex-col gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <PhoneCall className="w-8 h-8 text-cyan-500" />
            TeleCounsel
          </h2>
          <p className="text-slate-400 mt-2">
            Tactical scripts and teleprompter for engaging corporate agents in real-time.
          </p>
        </div>

        {/* Generator */}
        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Plus className="w-4 h-4 text-cyan-400" /> New Scenario
          </h3>
          <textarea 
            value={customPrompt}
            onChange={(e) => setCustomPrompt(e.target.value)}
            placeholder="e.g. Calling IRS about Notice CP2000, refusing to answer questions about income..."
            className="w-full bg-slate-950 border border-slate-700 rounded p-3 text-slate-200 text-sm h-24 focus:border-cyan-500 focus:outline-none resize-none"
          />
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !customPrompt}
            className="w-full mt-3 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Generate Script'}
          </button>
        </div>

        {/* Library List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
          {scripts.map(s => (
            <div 
              key={s.id}
              onClick={() => handleSelectScript(s)}
              className={`p-4 rounded-lg cursor-pointer transition-colors border ${activeScript?.id === s.id ? 'bg-cyan-900/20 border-cyan-500/50' : 'bg-slate-900 border-slate-800 hover:border-slate-700'}`}
            >
              <h4 className={`font-medium ${activeScript?.id === s.id ? 'text-cyan-400' : 'text-slate-200'}`}>
                {s.title}
              </h4>
              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{s.description}</p>
              <div className="flex gap-2 mt-2">
                {s.tags?.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-0.5 bg-slate-950 rounded text-slate-400 uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Teleprompter */}
      <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 relative flex flex-col overflow-hidden">
        {activeScript ? (
          <>
            {/* Header */}
            <div className="p-4 border-b border-slate-800 bg-slate-900 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-white">{activeScript.title}</h3>
                <span className="text-xs text-slate-400">Step {stepIndex + 1} of {activeScript.steps.length}</span>
              </div>
              <button onClick={() => setActiveScript(null)} className="text-slate-500 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Prompt Area */}
            <div className="flex-1 p-8 flex flex-col justify-center items-center text-center">
               <div className="max-w-3xl animate-in fade-in slide-in-from-right duration-300" key={stepIndex}>
                  <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-mono uppercase mb-6">
                    {activeScript.steps[stepIndex].label}
                  </span>
                  <p className="text-3xl md:text-4xl font-serif text-slate-100 leading-tight">
                    "{activeScript.steps[stepIndex].text}"
                  </p>
                  {activeScript.steps[stepIndex].guidance && (
                    <div className="mt-8 p-4 bg-slate-900 rounded border border-slate-800 text-slate-400 text-sm inline-flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-cyan-500" />
                      {activeScript.steps[stepIndex].guidance}
                    </div>
                  )}
               </div>
            </div>

            {/* Objection Dojo (Bottom Overlay) */}
            <div className="p-6 bg-slate-900 border-t border-slate-800">
               <h4 className="text-xs font-mono text-red-400 uppercase mb-3 flex items-center gap-2">
                 <ShieldAlert className="w-4 h-4" /> Objection Handlers (Click to View)
               </h4>
               <div className="flex flex-wrap gap-2">
                 {activeScript.objections.map((obj, i) => (
                   <button
                     key={i}
                     onClick={() => notify?.('info', `SAY THIS: "${obj.response}"`)}
                     className="px-3 py-2 bg-red-900/20 hover:bg-red-900/40 border border-red-500/30 text-red-200 text-sm rounded transition-colors"
                   >
                     {obj.trigger}
                   </button>
                 ))}
               </div>
            </div>

            {/* Navigation Controls */}
            <div className="p-4 bg-slate-950 flex justify-between items-center border-t border-slate-800">
               <button 
                 onClick={prevStep}
                 disabled={stepIndex === 0}
                 className="px-6 py-3 rounded bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-30 flex items-center gap-2"
               >
                 <ChevronLeft className="w-4 h-4" /> Previous
               </button>
               <button 
                 onClick={nextStep}
                 disabled={stepIndex === activeScript.steps.length - 1}
                 className="px-6 py-3 rounded bg-cyan-600 hover:bg-cyan-500 text-white disabled:opacity-30 flex items-center gap-2 font-bold"
               >
                 Next Step <ChevronRight className="w-4 h-4" />
               </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-600 select-none">
             <PhoneCall className="w-20 h-20 mb-6 opacity-20" />
             <p className="text-lg font-medium">Select a script to engage TeleCounsel</p>
             <p className="text-sm mt-2">Or generate a new one for your specific situation.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeleCounsel;
