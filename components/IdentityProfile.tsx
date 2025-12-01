
import React, { useState, useEffect } from 'react';
import { 
  User, 
  Save, 
  MapPin, 
  CreditCard, 
  Calendar, 
  Mail, 
  Phone, 
  Fingerprint,
  CheckCircle
} from 'lucide-react';
import { IdentityProfile, NotifyFn } from '../types';
import { saveIdentityProfile, getIdentityProfile } from '../services/storage';

interface IdentityProfileProps {
  notify?: NotifyFn;
}

const IdentityProfileComponent: React.FC<IdentityProfileProps> = ({ notify }) => {
  const [profile, setProfile] = useState<IdentityProfile>({
    legalName: '',
    livingName: '',
    autograph: '',
    status: 'US Citizen',
    dateOfBirth: '',
    mailingAddress: '',
    email: '',
    phoneNumber: '',
    taxId: ''
  });

  useEffect(() => {
    const saved = getIdentityProfile();
    if (saved) {
      setProfile(saved);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfile({...profile, [e.target.name]: e.target.value});
  };

  const handleSave = () => {
    saveIdentityProfile(profile);
    notify?.('success', 'Identity profile secured locally.');
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-full">
      <div className="w-full lg:w-1/3 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            <Fingerprint className="w-8 h-8 text-sky-500" />
            Identity Management
          </h2>
          <p className="text-slate-400 mt-2">
            Store your sovereign identity details securely on your device. This data is used to auto-fill affidavits and filings.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <User className="w-4 h-4 text-sky-400" /> Personal Details & Status
            </h3>
            
            <div>
              <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Legal Name (ALL CAPS)</label>
              <input 
                type="text"
                name="legalName"
                value={profile.legalName}
                onChange={handleChange}
                placeholder="JOHN HENRY DOE"
                className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Living Name (Upper & Lower)</label>
              <input 
                type="text"
                name="livingName"
                value={profile.livingName}
                onChange={handleChange}
                placeholder="John Henry: Doe"
                className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Autograph</label>
              <input 
                type="text"
                name="autograph"
                value={profile.autograph}
                onChange={handleChange}
                placeholder="by: John-Henry: of the family Doe"
                className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-sky-500 focus:outline-none"
              />
            </div>
             <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Claimed Status</label>
                <select
                  name="status"
                  value={profile.status}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-sky-500 focus:outline-none"
                >
                  <option>US Citizen</option>
                  <option>American National</option>
                  <option>Sovereign</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Date of Birth</label>
                <div className="relative">
                  <Calendar className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="date"
                    name="dateOfBirth"
                    value={profile.dateOfBirth}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-700 rounded p-2 pl-8 text-slate-200 focus:border-sky-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-slate-800 pb-2">
              <MapPin className="w-4 h-4 text-sky-400" /> Contact & Tax
            </h3>
            
            <div>
              <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Mailing Address</label>
              <input 
                type="text"
                name="mailingAddress"
                value={profile.mailingAddress}
                onChange={handleChange}
                placeholder="123 Freedom Blvd, State Republic"
                className="w-full bg-slate-950 border border-slate-700 rounded p-2 text-slate-200 focus:border-sky-500 focus:outline-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Email</label>
                <div className="relative">
                    <Mail className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-slate-700 rounded p-2 pl-8 text-slate-200 focus:border-sky-500 focus:outline-none text-sm"
                    />
                </div>
               </div>
               <div>
                <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Phone</label>
                <div className="relative">
                    <Phone className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                        type="tel"
                        name="phoneNumber"
                        value={profile.phoneNumber}
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-slate-700 rounded p-2 pl-8 text-slate-200 focus:border-sky-500 focus:outline-none text-sm"
                    />
                </div>
               </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-500 uppercase mb-1">Tax ID / SSN (Stored Locally)</label>
              <div className="relative">
                <CreditCard className="absolute left-2 top-2.5 w-4 h-4 text-slate-500" />
                <input 
                  type="text"
                  name="taxId"
                  value={profile.taxId}
                  onChange={handleChange}
                  placeholder="XXX-XX-XXXX"
                  className="w-full bg-slate-950 border border-slate-700 rounded p-2 pl-8 text-slate-200 focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full mt-4 py-3 bg-sky-600 hover:bg-sky-500 text-white font-medium rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Profile
          </button>
        </div>
      </div>

      {/* Info Column */}
      <div className="flex-1 space-y-6">
         <div className="bg-sky-900/10 border border-sky-500/20 p-6 rounded-xl">
            <h3 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
               <CheckCircle className="w-5 h-5 text-sky-500" /> Data Privacy Guarantee
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
               All identity data entered here is stored <strong>exclusively in your browser's LocalStorage</strong>. 
               It is never transmitted to a backend server or cloud storage (other than when you explicitly send a prompt to the AI for processing). 
               This allows you to maintain sovereignty over your personal information while enabling rapid document generation.
            </p>
         </div>

         <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-lg font-medium text-white mb-4">Stored Data Preview</h3>
            <div className="space-y-3 text-sm">
               <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">Claimed Status</span>
                  <span className="font-mono text-sky-400">{profile.status || 'Not Set'}</span>
               </div>
               <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">Legal Entity</span>
                  <span className="font-mono text-slate-200">{profile.legalName || 'Not Set'}</span>
               </div>
               <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">Natural Person</span>
                  <span className="font-mono text-slate-200">{profile.livingName || 'Not Set'}</span>
               </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">Autograph</span>
                  <span className="font-mono text-slate-200 truncate max-w-[200px]">{profile.autograph || 'Not Set'}</span>
               </div>
               <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">Jurisdiction (Addr)</span>
                  <span className="font-mono text-slate-200 truncate max-w-[200px]">{profile.mailingAddress || 'Not Set'}</span>
               </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-500">Tax ID / Exemption</span>
                  <span className="font-mono text-slate-200">{profile.taxId ? '********' : 'Not Set'}</span>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default IdentityProfileComponent;
