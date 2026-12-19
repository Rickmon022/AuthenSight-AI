import React from "react";
import { formatConfidence, toBooleanClaim } from "../utils/prediction";

function PredictionSummary({ ansClaim, ansPerc }) {
  const isAuthentic = toBooleanClaim(ansClaim);
  const confidence = formatConfidence(ansPerc);

  return (
    <div className="grid gap-6">
      {/* Claim Metric */}
      <div className="bg-black/40 rounded-2xl p-6 border border-white/5 group hover:border-emerald-500/30 transition-colors">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">
          Detection Label
        </p>
        <div className="flex items-center gap-3">
          <div
            className={`h-3 w-3 rounded-full animate-pulse ${
              isAuthentic
                ? "bg-emerald-500 shadow-[0_0_12px_#10b981]"
                : "bg-red-500 shadow-[0_0_12px_#ef4444]"
            }`}
          />
          <p
            className={`text-2xl font-black tracking-tight uppercase ${
              isAuthentic ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {isAuthentic ? "Verified Authentic" : "Synthetic Detect"}
          </p>
        </div>
      </div>

      {/* Surety Metric */}
      <div className="bg-black/40 rounded-2xl p-6 border border-white/5 group hover:border-emerald-500/30 transition-colors">
        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
          Neural Confidence Score
        </p>
        <div className="flex items-baseline gap-1">
          <p className="text-5xl md:text-6xl font-black font-mono text-white tracking-tighter italic">
            {confidence}
          </p>
          <span className="text-xl font-black text-emerald-500">%</span>
        </div>
      </div>
    </div>
  );
}

export default PredictionSummary;
