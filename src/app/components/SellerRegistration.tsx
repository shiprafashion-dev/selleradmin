import React, { useState } from 'react';
import { Card } from "./ui/card";
import { CheckCircle2, ChevronRight, Info } from 'lucide-react';

const phases = [
  { id: 'gstin', label: 'GSTIN Check' },
  { id: 'basic', label: 'Basic Information' },
  { id: 'business', label: 'Business Details' },
  { id: 'warehouse', label: 'Warehouse Details' },
  { id: 'bank', label: 'Bank Details' },
  { id: 'brand', label: 'Brand Details' },
  { id: 'apob', label: 'APOB Details' },
  { id: 'declaration', label: 'Declaration' },
];

export function SellerRegistration() {
  const [activePhase, setActivePhase] = useState('gstin');
  const [completedPhases, setCompletedPhases] = useState(['gstin', 'basic']); // Mock completed

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Revised Policy Banner */}
      <div className="bg-emerald-100 text-slate-800 text-xs py-2 px-4 flex justify-between items-center font-medium">
        <p className="mx-auto">
          The TAT for raising SPF claims is revised to 7 days from delivery. Updated policy is effective: 15th Feb'26.
        </p>
        <button className="text-lg">&times;</button>
      </div>

      <div className="flex flex-1 p-6 gap-6 max-w-7xl mx-auto w-full">
        {/* Sidebar Navigation */}
        <aside className="w-64 space-y-3">
          <Card className="p-4 mb-4">
            <p className="text-xs font-bold mb-2">Completion Progress</p>
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div className="bg-indigo-600 h-full w-full"></div>
            </div>
            <p className="text-right text-[10px] mt-1 text-slate-500">100% Complete</p>
          </Card>

          <div className="space-y-2">
            {phases.map((phase) => (
              <button
                key={phase.id}
                onClick={() => setActivePhase(phase.id)}
                className={`w-full flex items-center justify-between p-3 rounded-md border transition-all ${
                  activePhase === phase.id 
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold' 
                  : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                <span className="text-sm">{phase.label}</span>
                {completedPhases.includes(phase.id) && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Form Content */}
        <main className="flex-1">
          <Card className="p-8 h-full min-h-[500px]">
            {activePhase === 'gstin' && <GSTINCheckView />}
          </Card>
        </main>
      </div>
    </div>
  );
}

function GSTINCheckView() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-bold mb-4">GSTIN Check</h2>
        <p className="text-sm text-slate-600 mb-2">Please enter your GST Identification Number.</p>
        <p className="text-xs text-slate-400 italic">Note - Based on this entry, some of the details in the form will be automatically filled.</p>
      </div>

      <div className="space-y-2 max-w-xl">
        <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
          GSTIN Details <Info className="h-3 w-3 text-indigo-500" />
        </label>
        <input 
          placeholder="Enter your GST Number" 
          className="w-full p-3 border rounded border-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      <div className="pt-8 border-t border-slate-100">
        <p className="text-sm font-bold text-slate-700 mb-6">Your business details are shown below:</p>
        <div className="grid grid-cols-4 gap-y-8 gap-x-4">
          <DetailItem label="Registered Company Name" value="SRISRIPORT LLP" />
          <DetailItem label="PAN Number" value="AEPFS8081N" />
          <DetailItem label="City" value="Gorakhpur" />
          <DetailItem label="Pincode" value="273013" />
          <DetailItem label="Registered Address" value="C/O Pushpa Pandey, 1st Floor, Gorakhpur..." />
          <DetailItem label="State" value="UTTAR PRADESH" />
          <DetailItem label="Country" value="India" />
          <DetailItem label="GSTIN" value="09AEPFS8081N2ZW" />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] uppercase text-slate-400 font-bold">{label}</p>
      <p className="text-xs font-semibold text-slate-800 leading-tight">{value}</p>
    </div>
  );
}