import React from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import PredictionSummary from './PredictionSummary'

function Unsigned() {
    const navigate = useNavigate()

    const image = useSelector(state => state.auth.unsignedImage)
    const ansClaim = useSelector(state => state.auth.unsignedClaim)
    const ansPerc = useSelector(state => state.auth.unsignedPerc)
    const type = useSelector(state => state.auth.type)
    const navigateToHome = () => {

        navigate("/")
    }

    if (!image || ansClaim === null || ansPerc === null) {
        return (
            <div className="min-h-screen w-screen bg-[#02040a] flex flex-col items-center justify-center gap-8 px-6 text-center relative overflow-hidden">
                <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-600/5 blur-[120px] pointer-events-none" />
                <div className="relative z-10 max-w-xl bg-slate-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] shadow-2xl p-10 flex flex-col items-center gap-5">
                    <h2 className="text-3xl font-black text-white tracking-tighter uppercase">
                        No Analysis Result
                    </h2>
                    <p className="text-slate-500 font-mono text-xs tracking-widest uppercase">
                        Temporary session data is unavailable. Please run a new analysis.
                    </p>
                    <button
                        onClick={navigateToHome}
                        type="button"
                        className="px-10 py-4 rounded-2xl bg-emerald-600 text-white font-black uppercase tracking-[0.2em] text-sm hover:bg-emerald-500 transition-colors active:scale-95"
                    >
                        New Analysis Node
                    </button>
                </div>
            </div>
        )
    }
  return (
    <div className='flex flex-col items-center min-h-screen w-screen bg-[#02040a] relative overflow-hidden selection:bg-emerald-500/30'>
    {/* Ambient Forensic Glows */}
    <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-600/5 blur-[120px] pointer-events-none" />
    <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-900/5 blur-[120px] pointer-events-none" />

    <div className="flex items-center justify-center p-6 mt-12 md:mt-20 relative z-10 w-full">
        <div className="max-w-5xl w-full bg-slate-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] shadow-2xl p-8 md:p-12 flex flex-col md:flex-row gap-12 overflow-hidden">
            
            {/* Left: Forensic Analysis Metrics */}
            <div className="flex-1 space-y-8">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="h-6 w-1 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                        <h2 className="text-3xl font-black text-white tracking-tighter uppercase">
                            Analysis Result
                        </h2>
                    </div>
                    <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase pl-4">
                        Status: Temporary Session Log
                    </p>
                </div>

                {/* Prediction Metrics */}
                <PredictionSummary ansClaim={ansClaim} ansPerc={ansPerc} />
            </div>

            {/* Right: Forensic Media Container */}
            <div className="flex-1 flex items-center justify-center">
                <div className="relative rounded-[2.5rem] overflow-hidden border-2 border-white/5 shadow-2xl bg-black w-full group">
                    {/* HUD / Scanning Overlay */}
                    <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
                    
                    {/* Animated Scanning Line */}
                    <div className="absolute inset-0 z-20 pointer-events-none">
                        <div className="w-full h-[2px] bg-emerald-500/50 shadow-[0_0_15px_#10b981] animate-[scanVertical_4s_linear_infinite]" />
                        <style>{`
                            @keyframes scanVertical {
                                0% { transform: translateY(-100%); }
                                100% { transform: translateY(1000%); }
                            }
                        `}</style>
                    </div>

                    {type === "image" ? (
                        <img
                            src={image}
                            alt="Analyzed content"
                            className="w-full max-h-[300px] md:max-h-[400px] object-contain relative z-0 group-hover:scale-105 transition-transform duration-700"
                        />
                    ) : (
                        <video
                            src={image}
                            className="w-full h-full object-contain relative z-0"
                            controls
                            playsInline
                        />
                    )}

                    {/* Corner Tech Accents */}
                    <div className="absolute top-4 left-4 border-t-2 border-l-2 border-emerald-500/40 w-8 h-8 rounded-tl-xl z-20" />
                    <div className="absolute bottom-4 right-4 border-b-2 border-r-2 border-emerald-500/40 w-8 h-8 rounded-br-xl z-20" />
                </div>
            </div>
        </div>
    </div>

    {/* CTA Action Button */}
    <button
        onClick={navigateToHome}
        type="button"
        className="group relative px-12 py-4 mt-6 mb-12 rounded-2xl bg-emerald-600 text-white font-black uppercase tracking-[0.2em] text-sm overflow-hidden shadow-xl shadow-emerald-900/20 transition-all duration-300 active:scale-95"
    >
        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-[-20deg]" />
        <span className="relative z-10">Authen-Sight Again</span>
    </button>
</div>
);
}

export default Unsigned
