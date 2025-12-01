
import React, { useState } from 'react';
import { 
  BookOpen, 
  ExternalLink, 
  Scale, 
  Gavel, 
  FileText, 
  Search, 
  Library, 
  AlertTriangle,
  Copy,
  Check,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { GlossaryTerm, Statute, NotifyFn } from '../types';

interface LegalResourcesProps {
  notify?: NotifyFn;
}

const GLOSSARY_DB: GlossaryTerm[] = [
  {
    term: "Person",
    definition: "A legal entity, fiction, or corporation. Often distinguished from 'living man' or 'woman' in sovereign constructs. See 26 USC §7701(a)(1).",
    sovereign_note: "Do not confuse with your biological self. When summoned as a 'person', the court is addressing the corporate strawman."
  },
  {
    term: "Strawman",
    definition: "The artificial legal person created by the state at birth via the Birth Certificate, often denoted by the name in ALL CAPITAL LETTERS.",
    sovereign_note: "This entity holds the debts and liabilities, distinct from the living beneficiary."
  },
  {
    term: "Accepted for Value (A4V)",
    definition: "A commercial process of accepting a presentment (bill/claim) and returning it to the issuer for discharge, rather than dishonoring it.",
    sovereign_note: "Based on the concept that U.S. citizens are creditors of the bankrupt US Corporation (HJR 192)."
  },
  {
    term: "Sui Juris",
    definition: "Of one's own right; possessing full social and civil rights; not under any legal disability, or the power of another, or guardianship.",
    sovereign_note: "The status claimed by a free sovereign inhabitant."
  },
  {
    term: "UCC 1-308",
    definition: "Performance or Acceptance under Reservation of Rights. 'A party that with explicit reservation of rights performs... does not thereby prejudice the rights reserved.'",
    sovereign_note: "Vital for signing documents without waiving common law rights (formerly UCC 1-207)."
  },
  {
    term: "Cestui Que Vie Trust",
    definition: "A trust created when a person is declared 'dead at sea' or lost. In sovereign theory, this trust is created at birth for the strawman.",
    sovereign_note: "Reclaiming the value of this trust is often the goal of status correction."
  },
  {
    term: "Capitis Diminutio Maxima",
    definition: "Maximum loss of status. In Roman law, the loss of liberty, citizenship, and family. Often associated with capitalization of names (JOHN DOE).",
  },
  {
    term: "Presentment",
    definition: "A demand for payment or acceptance made by or on behalf of a holder of an instrument.",
    sovereign_note: "A bill is a presentment. It must be accepted or dishonored. Silence is dishonor."
  },
  {
    term: "Dishonor",
    definition: "Refusal to accept or pay a draft or instrument when presented.",
    sovereign_note: "In commerce, dishonor puts you in default. Always accept (conditionally or for value)."
  }
];

const STATUTE_DB: Statute[] = [
  {
    id: 'ucc-1-308',
    title: 'Performance or Acceptance Under Reservation of Rights',
    citation: 'UCC § 1-308',
    fullText: `(a) A party that with explicit reservation of rights performs or promises performance or assents to performance in a manner demanded or offered by the other party does not thereby prejudice the rights reserved. Such words as "without prejudice," "under protest," or the like are sufficient.\n\n(b) Subsection (a) does not apply to an accord and satisfaction.`,
    riskAnalysis: {
      frictionLevel: 'Medium',
      mainstreamView: 'Allows parties to continue performance under a contract while reserving rights to sue later. Does not magically immunize one from all statutory laws.',
      sovereignView: 'The "Golden Key" to interact with the commercial system without waiving common law rights or entering into joinder. Essential for all signatures.'
    }
  },
  {
    id: 'ucc-3-603',
    title: 'Tender of Payment',
    citation: 'UCC § 3-603',
    fullText: `(a) If tender of payment of an obligation to pay an instrument is made to a person entitled to enforce the instrument, the effect of tender is governed by principles of law applicable to tender of payment under a simple contract.\n\n(b) If tender of payment of an obligation to pay an instrument is made to a person entitled to enforce the instrument and the tender is refused, there is discharge, to the extent of the amount of the tender, of the obligation of an indorser or accommodation party having a right of recourse with respect to the obligation to which the tender relates.`,
    riskAnalysis: {
      frictionLevel: 'High',
      mainstreamView: 'Applies to negotiable instruments. Offering to pay (tendering) stops interest accrual if refused, but rarely discharges the principal debt entirely for the primary obligor.',
      sovereignView: 'Tendering a "coupon" or "A4V" is a valid tender. If the corporation refuses it, the debt is discharged because they refused payment.'
    }
  },
  {
    id: 'hjr-192',
    title: 'Joint Resolution to Suspend the Gold Standard',
    citation: 'HJR 192 (Public Law 73-10)',
    fullText: `Resolved by the Senate and House of Representatives of the United States of America in Congress assembled, That (a) every provision contained in or made with respect to any obligation which purports to give the obligee a right to require payment in gold or a particular kind of coin or currency... is declared to be against public policy; and no such provision shall be contained in or made with respect to any obligation hereafter incurred.\n\nEvery obligation, heretofore or hereafter incurred, whether or not any such provision is contained therein or made with respect thereto, shall be discharged upon payment, dollar for dollar, in any coin or currency which at the time of payment is legal tender for public and private debts.`,
    riskAnalysis: {
      frictionLevel: 'High',
      mainstreamView: 'Repealed/Superseded. Simply removed the requirement to pay in gold. Courts routinely dismiss arguments claiming it creates a "prepaid" system for individual debts.',
      sovereignView: 'The foundation of the "remedy." Since the government took the gold, they must discharge the debts of the people (Limited Liability). Creating "money of account" rather than payment of substance.'
    }
  },
    {
    id: 'const-14-amend',
    title: '14th Amendment, Section 1 - Citizenship, Due Process, and Equal Protection',
    citation: 'U.S. Constitution, 14th Amendment, § 1',
    fullText: `All persons born or naturalized in the United States, and subject to the jurisdiction thereof, are citizens of the United States and of the State wherein they reside. No State shall make or enforce any law which shall abridge the privileges or immunities of citizens of the United States; nor shall any State deprive any person of life, liberty, or property, without due process of law; nor deny to any person within its jurisdiction the equal protection of the laws.`,
    riskAnalysis: {
      frictionLevel: 'High',
      mainstreamView: 'Establishes birthright citizenship and ensures that state governments must adhere to due process and equal protection laws for all persons.',
      sovereignView: 'Creates a secondary "federal citizen" (a "person" subject to jurisdiction) as opposed to a "state Citizen" or "American National" (the sovereign). Claiming to be a "14th amendment citizen" is seen as consenting to federal jurisdiction and waiving sovereign status.'
    }
  },
  {
    id: 'const-art-1-10',
    title: 'Powers Prohibited to the States',
    citation: 'U.S. Constitution Article I, Section 10',
    fullText: `No State shall enter into any Treaty, Alliance, or Confederation; grant Letters of Marque and Reprisal; coin Money; emit Bills of Credit; make any Thing but gold and silver Coin a Tender in Payment of Debts; pass any Bill of Attainder, ex post facto Law, or Law impairing the Obligation of Contracts, or grant any Title of Nobility.`,
    riskAnalysis: {
      frictionLevel: 'Medium',
      mainstreamView: 'Restricts States from issuing their own currency. Does not prevent the Federal Government (Congress) from establishing legal tender laws (Fiat currency).',
      sovereignView: 'Proof that Federal Reserve Notes are not lawful money for paying debts, only discharging them. Only gold/silver can "pay" a debt at common law.'
    }
  },
  {
    id: 'fdcpa-809',
    title: 'Validation of Debts',
    citation: '15 USC § 1692g',
    fullText: `(a) Notice of debt; contents\nWithin five days after the initial communication with a consumer in connection with the collection of any debt, a debt collector shall, unless the following information is contained in the initial communication... send the consumer a written notice containing—\n(1) the amount of the debt;\n(2) the name of the creditor to whom the debt is owed;\n(3) a statement that unless the consumer, within thirty days after receipt of the notice, disputes the validity of the debt... the debt will be assumed to be valid by the debt collector...`,
    riskAnalysis: {
      frictionLevel: 'Low',
      mainstreamView: 'Standard consumer protection law. Collectors must validate upon request.',
      sovereignView: 'A powerful tool to force collectors to produce the "original contract." If they cannot verify, they cannot collect.'
    }
  }
];

const LegalResources: React.FC<LegalResourcesProps> = ({ notify }) => {
  const [activeTab, setActiveTab] = useState<'library' | 'glossary' | 'statutes'>('statutes');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatute, setSelectedStatute] = useState<Statute>(STATUTE_DB[0]);

  const filteredTerms = GLOSSARY_DB.filter(t => 
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredStatutes = STATUTE_DB.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.citation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    notify?.('success', `${label} copied to citation engine.`);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
       <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Lawful Usability Library</h2>
            <p className="text-slate-400">
              Embedded legal corpus for anchoring actions in verifiable law.
            </p>
          </div>
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
             <button 
               onClick={() => setActiveTab('statutes')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'statutes' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <Scale className="w-4 h-4" /> Statute Viewer
             </button>
             <button 
               onClick={() => setActiveTab('glossary')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'glossary' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <BookOpen className="w-4 h-4" /> Glossary
             </button>
             <button 
               onClick={() => setActiveTab('library')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'library' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <Library className="w-4 h-4" /> External Links
             </button>
          </div>
       </div>

       {/* --- STATUTE VIEWER --- */}
       {activeTab === 'statutes' && (
         <div className="flex-1 flex flex-col lg:flex-row gap-6 h-full min-h-[500px]">
           {/* Sidebar List */}
           <div className="w-full lg:w-1/3 bg-slate-900 rounded-xl border border-slate-800 flex flex-col overflow-hidden">
             <div className="p-4 border-b border-slate-800 bg-slate-950/50">
               <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search Codes (UCC, USC)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-200 focus:border-indigo-500 focus:outline-none text-sm"
                  />
               </div>
             </div>
             <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredStatutes.map(statute => (
                  <button
                    key={statute.id}
                    onClick={() => setSelectedStatute(statute)}
                    className={`w-full text-left p-3 rounded-lg text-sm transition-colors flex items-center justify-between group ${selectedStatute.id === statute.id ? 'bg-indigo-600/20 border border-indigo-500/50 text-indigo-200' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
                  >
                    <div>
                      <div className="font-bold">{statute.citation}</div>
                      <div className="text-xs opacity-70 truncate max-w-[200px]">{statute.title}</div>
                    </div>
                    {selectedStatute.id === statute.id && <ChevronRight className="w-4 h-4" />}
                  </button>
                ))}
             </div>
           </div>

           {/* Detail View */}
           <div className="flex-1 bg-slate-100 text-slate-900 rounded-xl overflow-hidden flex flex-col shadow-2xl relative">
              <div className="p-6 border-b border-slate-300 bg-slate-200 flex items-start justify-between">
                 <div>
                   <h2 className="text-2xl font-serif font-bold text-slate-900 mb-1">{selectedStatute.citation}</h2>
                   <p className="text-sm text-slate-600 font-medium">{selectedStatute.title}</p>
                 </div>
                 <div className="flex gap-2">
                   <button 
                     onClick={() => copyToClipboard(selectedStatute.citation, 'Citation')}
                     className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 rounded text-xs font-semibold flex items-center gap-2 transition-colors"
                   >
                     <Copy className="w-3 h-3" /> Cite
                   </button>
                   <button 
                     onClick={() => copyToClipboard(selectedStatute.fullText, 'Full text')}
                     className="px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-500 rounded text-xs font-semibold flex items-center gap-2 transition-colors"
                   >
                     <FileText className="w-3 h-3" /> Copy Text
                   </button>
                 </div>
              </div>

              <div className="flex-1 overflow-y-auto p-8 font-serif text-lg leading-relaxed whitespace-pre-wrap">
                 {selectedStatute.fullText}
              </div>

              {/* Risk Mapper Overlay */}
              <div className="p-6 bg-slate-50 border-t border-slate-300">
                 <div className="flex items-center gap-2 mb-4">
                   <ShieldAlert className="w-5 h-5 text-slate-700" />
                   <h3 className="font-bold text-slate-700 uppercase tracking-wide text-sm">Risk Mapper & Analysis</h3>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Friction Level */}
                    <div className={`p-4 rounded border flex flex-col items-center justify-center text-center
                      ${selectedStatute.riskAnalysis.frictionLevel === 'High' ? 'bg-red-100 border-red-300 text-red-800' : 
                        selectedStatute.riskAnalysis.frictionLevel === 'Medium' ? 'bg-amber-100 border-amber-300 text-amber-800' : 
                        'bg-emerald-100 border-emerald-300 text-emerald-800'}
                    `}>
                       <span className="text-xs uppercase font-bold mb-1">Friction Level</span>
                       <span className="text-xl font-bold">{selectedStatute.riskAnalysis.frictionLevel}</span>
                    </div>

                    {/* Mainstream View */}
                    <div className="p-4 bg-white border border-slate-200 rounded text-sm text-slate-600">
                       <span className="text-xs font-bold text-slate-400 uppercase block mb-2">Mainstream View</span>
                       {selectedStatute.riskAnalysis.mainstreamView}
                    </div>

                    {/* Sovereign View */}
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded text-sm text-indigo-900">
                       <span className="text-xs font-bold text-indigo-400 uppercase block mb-2">Sovereign View</span>
                       {selectedStatute.riskAnalysis.sovereignView}
                    </div>
                 </div>
              </div>
           </div>
         </div>
       )}

       {/* --- GLOSSARY --- */}
       {activeTab === 'glossary' && (
         <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 flex flex-col overflow-hidden animate-in slide-in-from-right-4 duration-300">
            <div className="p-4 border-b border-slate-800 bg-slate-950/50">
               <div className="relative max-w-lg">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search the Obscured Knowledge base..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
                  />
               </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {filteredTerms.length === 0 ? (
                 <div className="text-center text-slate-500 py-12">
                    <p>No terms found matching "{searchTerm}"</p>
                 </div>
              ) : (
                filteredTerms.map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-lg border border-slate-800 hover:border-indigo-500/30 transition-colors group relative">
                    <div className="flex items-center justify-between mb-2">
                       <h3 className="text-lg font-bold text-indigo-400">{item.term}</h3>
                       <div className="flex gap-2">
                         <button 
                           onClick={() => copyToClipboard(item.definition, 'Definition')}
                           className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-800 rounded text-slate-500 transition-opacity"
                           title="Copy Definition"
                         >
                           <Copy className="w-3 h-3" />
                         </button>
                         <span className="text-[10px] uppercase bg-slate-900 text-slate-500 px-2 py-1 rounded border border-slate-800">Defined</span>
                       </div>
                    </div>
                    <p className="text-slate-300 text-sm mb-3">{item.definition}</p>
                    {item.sovereign_note && (
                       <div className="mt-2 p-2 bg-amber-500/5 border-l-2 border-amber-500 text-xs text-amber-500/80 italic">
                          <span className="font-bold not-italic mr-1">Sovereign Note:</span>
                          {item.sovereign_note}
                       </div>
                    )}
                  </div>
                ))
              )}
            </div>
         </div>
       )}

       {/* --- EXTERNAL LINKS --- */}
       {activeTab === 'library' && (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <ResourceCard 
              title="Uniform Commercial Code"
              icon={<Scale className="w-6 h-6 text-amber-500" />}
              items={[
                { label: "UCC 1-308: Reservation of Rights", link: "https://www.law.cornell.edu/ucc/1/1-308" },
                { label: "UCC 3-603: Tender of Payment", link: "https://www.law.cornell.edu/ucc/3/3-603" },
                { label: "UCC 9-109: Scope of Article 9", link: "https://www.law.cornell.edu/ucc/9/9-109" }
              ]}
            />
            <ResourceCard 
              title="Consumer Protection"
              icon={<Gavel className="w-6 h-6 text-indigo-500" />}
              items={[
                { label: "FDCPA (15 USC 1692)", link: "https://www.ftc.gov/legal-library/browse/rules/fair-debt-collection-practices-act-text" },
                { label: "FCRA (15 USC 1681)", link: "https://www.ftc.gov/legal-library/browse/statutes/fair-credit-reporting-act" },
                { label: "TILA (15 USC 1601)", link: "https://www.fdic.gov/regulations/laws/rules/6500-200.html" }
              ]}
            />
             <ResourceCard 
              title="Maxims of Law"
              icon={<BookOpen className="w-6 h-6 text-emerald-500" />}
              items={[
                { label: "Commerce & Truth", link: "#" },
                { label: "Unrebutted Affidavit", link: "#" },
                { label: "Notice to Agent is Notice to Principal", link: "#" }
              ]}
            />
             <div className="col-span-full bg-slate-900 p-6 rounded-xl border border-slate-800">
                <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                   <FileText className="w-5 h-5 text-slate-400" /> 
                   Quick Primer
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                   <div className="p-3 bg-slate-950 rounded border border-slate-800">
                     <span className="font-bold text-amber-500 block mb-1">Concept</span>
                     <span className="text-slate-400">Law vs. Statute: Statutes are corporate rules for entities within a jurisdiction. Law (Common/Natural) applies to living men.</span>
                   </div>
                   <div className="p-3 bg-slate-950 rounded border border-slate-800">
                     <span className="font-bold text-amber-500 block mb-1">Strategy</span>
                     <span className="text-slate-400">Always respond. Never argue the facts of the case, argue the jurisdiction and the standing of the plaintiff.</span>
                   </div>
                </div>
             </div>
         </div>
       )}
    </div>
  );
};

const ResourceCard: React.FC<{title: string, icon: React.ReactNode, items: {label: string, link: string}[]}> = ({title, icon, items}) => (
  <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
     <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="font-bold text-slate-200">{title}</h3>
     </div>
     <ul className="space-y-3">
       {items.map((item, i) => (
         <li key={i}>
           <a href={item.link} target="_blank" rel="noreferrer" className="text-sm text-slate-400 hover:text-cyan-400 flex items-center justify-between group">
             {item.label}
             <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
           </a>
         </li>
       ))}
     </ul>
  </div>
);

export default LegalResources;
