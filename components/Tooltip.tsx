import React, { useState } from 'react';
import { Info } from 'lucide-react';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative flex items-center">
      {children}
      <div 
        className="ml-2 cursor-pointer"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        <Info className="w-4 h-4 text-slate-500 hover:text-blue-400" />
      </div>
      {show && (
        <div className="absolute left-full ml-4 w-64 p-3 bg-slate-900 border border-slate-700 rounded-lg text-xs text-slate-300 z-10 animate-in fade-in duration-200">
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
