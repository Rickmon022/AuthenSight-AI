import React, { useEffect, useState } from 'react'
import { api } from './Axios/axios'
import { useNavigate, useParams } from 'react-router-dom'
import PredictionSummary from './PredictionSummary'
import { getApiErrorMessage } from '../utils/prediction'

function Query() {
    const { _id } = useParams()
    const navigate = useNavigate()
    const [query, setQuery] = useState({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [reloadToken, setReloadToken] = useState(0)
    const image = query.type === "image"

    useEffect(() => {
      let cancelled = false

      const getQuery = async () => {
        setLoading(true)
        setError('')
        try {
          const data = await api.post("/query/getquery", { _id })
          if (!cancelled) {
            if (!data?.data?.data) {
              throw new Error("The analysis result could not be found.")
            }
            setQuery(data.data.data)
          }
        } catch (err) {
          console.error("Failed to load query:", err)
          if (!cancelled) {
            setError(
              getApiErrorMessage(
                err,
                "Unable to load the analysis result. Please try again.",
                "backend service"
              )
            )
          }
        } finally {
          if (!cancelled) setLoading(false)
        }
      }

      getQuery()
      return () => {
        cancelled = true
      }
    }, [_id, reloadToken])

    const navigateToHome = () => {
        navigate("/")
    }

  return (
  <div className="min-h-screen w-screen bg-[#02040a] flex flex-col items-center px-4 relative overflow-hidden">

  {/* Forensic Background Ambient Glows */}
  <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-600/5 blur-[120px] pointer-events-none" />
  <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-900/5 blur-[120px] pointer-events-none" />

  <div className="flex items-center justify-center w-full py-12 md:py-24 relative z-10">
    <div className="w-full max-w-5xl bg-slate-900/40 backdrop-blur-3xl border border-white/5 rounded-[3rem] shadow-2xl p-8 md:p-12 flex flex-col md:flex-row gap-12 overflow-hidden">

      {/* Left: Forensic Metrics */}
      <div className="flex-1 space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-6 w-1 bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tighter uppercase">
              Forensic Report
            </h2>
          </div>
          <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase pl-4">
            Analysis Reference: {query._id?.slice(-8).toUpperCase() || "INTERNAL_GEN"}
          </p>
        </div>

        {loading ? (
          <div
            role="status"
            aria-live="polite"
            className="bg-black/40 rounded-2xl p-6 border border-white/5 flex flex-col items-center justify-center gap-4 py-16"
          >
            <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-emerald-400 font-mono text-xs tracking-widest uppercase">
              Loading analysis...
            </p>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="bg-red-500/10 rounded-2xl p-6 border border-red-500/30 flex flex-col gap-4"
          >
            <p className="text-red-300 font-mono text-xs leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={() => setReloadToken((token) => token + 1)}
              className="self-start px-6 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-200 font-black text-[10px] uppercase tracking-[0.2em] hover:bg-red-500/30 transition-colors"
            >
              Retry
            </button>
          </div>
        ) : (
          <PredictionSummary ansClaim={query.ansClaim} ansPerc={query.ansPerc} />
        )}
      </div>

      {/* Right: Forensic Media Viewer */}
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full max-w-sm md:max-w-md rounded-[2.5rem] overflow-hidden border-2 border-white/5 shadow-2xl bg-black aspect-square md:aspect-auto min-h-[320px]">

          {/* Scanline / HUD Overlay */}
          <div className="absolute inset-0 z-10 pointer-events-none opacity-20 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />

          {/* Horizontal Scanning Line */}
          <div className="absolute inset-0 z-20 pointer-events-none">
             <div className="w-full h-[2px] bg-emerald-500/50 shadow-[0_0_15px_#10b981] animate-[scanVertical_4s_linear_infinite]"
                  style={{ animationName: 'scanVertical' }} />
             <style>{`
                @keyframes scanVertical {
                  0% { transform: translateY(-100%); }
                  100% { transform: translateY(1000%); }
                }
             `}</style>
          </div>

          {loading ? (
            <div className="w-full h-full min-h-[320px] flex items-center justify-center">
              <p className="text-slate-600 font-mono text-[10px] tracking-widest uppercase">
                Retrieving media...
              </p>
            </div>
          ) : error ? (
            <div className="w-full h-full min-h-[320px] flex items-center justify-center px-8 text-center">
              <p className="text-slate-600 font-mono text-[10px] tracking-widest uppercase">
                Media unavailable
              </p>
            </div>
          ) : image ? (
            <img
              src={query.queryObject}
              alt="Analyzed content"
              className="w-full max-h-[400px] object-contain relative z-0"
            />
          ) : (
            <video
              src={query.queryObject}
              className="w-full h-full object-contain relative z-0"
              controls
              playsInline
            />
          )}

          {/* Technical Corner Accents */}
          <div className="absolute top-4 left-4 border-t-2 border-l-2 border-emerald-500/40 w-8 h-8 rounded-tl-xl z-20" />
          <div className="absolute bottom-4 right-4 border-b-2 border-r-2 border-emerald-500/40 w-8 h-8 rounded-br-xl z-20" />
        </div>
      </div>
    </div>
  </div>

  {/* CTA Button */}
  <button
    onClick={navigateToHome}
    type="button"
    className="relative group px-12 py-4 mb-12 rounded-2xl bg-emerald-600 overflow-hidden shadow-xl shadow-emerald-900/20 active:scale-95 transition-all duration-300"
  >
    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-[-20deg]" />
    <span className="relative z-10 text-white font-black uppercase tracking-[0.2em] text-sm">
      New Analysis Node
    </span>
  </button>
</div>
);

}

export default Query
