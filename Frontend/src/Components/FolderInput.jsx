import React, { useState, useRef } from "react";
import { api, apiAi } from "./Axios/axios.js";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { loadImage } from "../store/authSlice";
import {
  detectMediaType,
  getApiErrorMessage,
  normalizePrediction,
  validateMediaFile,
  IMAGE_TIMEOUT_MS,
  VIDEO_TIMEOUT_MS,
  SAVE_TIMEOUT_MS,
} from "../utils/prediction";

const FolderInput = () => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("ANALYZING MEDIA...");
  const [error, setError] = useState("");

  const fileInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const submittingRef = useRef(false);

  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);
  const dispatch = useDispatch();

  const fileType = detectMediaType(file);

  /* ---------------- FILE HANDLERS ---------------- */

  const selectFile = (candidate) => {
    if (!candidate || submittingRef.current) return;

    const validationError = validateMediaFile(candidate);
    if (validationError) {
      setError(validationError);
      setFile(null);
      return;
    }

    setError("");
    setFile(candidate);
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    e.target.value = null;

    if (!selected) return;

    if (e.target === fileInputRef.current && videoInputRef.current) {
      videoInputRef.current.value = null;
    }
    if (e.target === videoInputRef.current && fileInputRef.current) {
      fileInputRef.current.value = null;
    }

    selectFile(selected);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    if (!loading) setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (loading) return;

    const droppedFile = e.dataTransfer.files?.[0];
    if (!droppedFile) return;

    if (fileInputRef.current) fileInputRef.current.value = null;
    if (videoInputRef.current) videoInputRef.current.value = null;

    selectFile(droppedFile);
  };

  const openPicker = (inputRef) => {
    if (loading) return;
    inputRef.current?.click();
  };

  /* ---------------- MAIN ACTION ---------------- */

  const ask = async () => {
    if (submittingRef.current) return;

    const validationError = validateMediaFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    const mediaType = detectMediaType(file);
    submittingRef.current = true;
    setError("");
    setLoading(true);
    setLoadingMessage(
      mediaType === "video" ? "ANALYZING VIDEO..." : "ANALYZING IMAGE..."
    );

    let stage = "prediction";

    try {
      // ---- AI REQUEST ----
      const aiFormData = new FormData();
      aiFormData.append("queryObject", file);

      const response = await apiAi.post(
        mediaType === "image" ? "/predict" : "/predict-video",
        aiFormData,
        {
          timeout: mediaType === "image" ? IMAGE_TIMEOUT_MS : VIDEO_TIMEOUT_MS,
        }
      );

      const prediction = normalizePrediction(response.data);

      // ---- BACKEND REQUEST ----
      if (authStatus) {
        stage = "save";
        setLoadingMessage("SAVING ANALYSIS...");

        const queryFormData = new FormData();
        queryFormData.append("queryObject", file);
        queryFormData.append("type", mediaType);
        queryFormData.append("ansClaim", prediction.ansClaim);
        queryFormData.append("ansPerc", prediction.ansPerc);

        const res = await api.post("/query/queryInfo", queryFormData, {
          timeout: SAVE_TIMEOUT_MS,
        });

        if (!res?.data?.data?._id) {
          throw new Error("The analysis was saved without a valid identifier.");
        }

        navigate(`/query/${res.data.data._id}`);
      } else {
        const previewUrl = URL.createObjectURL(file);
        dispatch(
          loadImage({
            previewUrl,
            ansClaim: prediction.ansClaim,
            ansPerc: prediction.ansPerc,
            fileType: mediaType,
          })
        );
        navigate("/unsignedQuery");
      }
    } catch (err) {
      console.error("Analysis failed:", err);

      if (stage === "save") {
        const message = getApiErrorMessage(
          err,
          "Saving the analysis failed. Please try again.",
          "backend service"
        );
        setError(`Prediction completed, but the result could not be saved. ${message}`);
      } else {
        setError(
          getApiErrorMessage(
            err,
            "Analysis failed. Please try again.",
            "inference service"
          )
        );
      }
    } finally {
      submittingRef.current = false;
      setLoading(false);
      setLoadingMessage("ANALYZING MEDIA...");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <>
      {/* LOADING OVERLAY */}
      {loading && (
        <div
          role="status"
          aria-live="polite"
          aria-busy="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-emerald-400 font-mono text-sm tracking-widest">
              {loadingMessage}
            </p>
            <p className="text-slate-500 font-mono text-[10px] tracking-widest uppercase">
              Please keep this window open
            </p>
          </div>
        </div>
      )}

      <div
        className="w-full max-w-5xl"
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        {/* INPUT BOXES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">

          {/* IMAGE BOX */}
          <div
            onClick={() => openPicker(fileInputRef)}
            aria-disabled={loading}
            className={`group relative aspect-[4/3] rounded-[2rem] border-2 transition-all duration-500 flex flex-col items-center justify-center gap-6 ${
              loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            } ${isDragging ? "ring-2 ring-emerald-500/40" : ""} ${
              fileType === "image"
                ? "border-emerald-500 bg-emerald-500/[0.05] shadow-[0_0_40px_-15px_rgba(16,185,129,0.3)]"
                : "border-white/5 bg-white/[0.02] hover:border-emerald-500/40"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              accept="image/jpeg,image/png,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              disabled={loading}
              className="hidden"
            />

            <div
              className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-500 ${
                fileType === "image"
                  ? "bg-emerald-500 text-black shadow-lg"
                  : "bg-[#0d1117] text-slate-500 group-hover:text-emerald-400"
              }`}
            >
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>

            <span className="font-black text-white uppercase tracking-[0.3em] text-xs">
              Image Forensic
            </span>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              JPG / JPEG / PNG
            </span>
          </div>

          {/* VIDEO BOX */}
          <div
            onClick={() => openPicker(videoInputRef)}
            aria-disabled={loading}
            className={`group relative aspect-[4/3] rounded-[2rem] border-2 transition-all duration-500 flex flex-col items-center justify-center gap-6 ${
              loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            } ${isDragging ? "ring-2 ring-emerald-500/40" : ""} ${
              fileType === "video"
                ? "border-emerald-500 bg-emerald-500/[0.05] shadow-[0_0_40px_-15px_rgba(16,185,129,0.3)]"
                : "border-white/5 bg-white/[0.02] hover:border-emerald-500/40"
            }`}
          >
            <input
              type="file"
              ref={videoInputRef}
              accept="video/mp4,video/quicktime,video/x-msvideo,video/x-matroska,.mp4,.mov,.avi,.mkv"
              onChange={handleFileChange}
              disabled={loading}
              className="hidden"
            />

            <div
              className={`w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-500 ${
                fileType === "video"
                  ? "bg-emerald-500 text-black shadow-lg"
                  : "bg-[#0d1117] text-slate-500 group-hover:text-emerald-400"
              }`}
            >
              <svg
                className="w-10 h-10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>

            <span className="font-black text-white uppercase tracking-[0.3em] text-xs">
              Video Forensic
            </span>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              MP4 / MOV / AVI / MKV
            </span>
          </div>
        </div>

        {/* ACTION BAR */}
        <div className="flex flex-col p-10 bg-[#0d1117]/60 backdrop-blur-xl border border-white/5 rounded-[3rem] gap-8 shadow-2xl">
          {error && (
            <div
              role="alert"
              className="flex items-start justify-between gap-4 w-full px-5 py-4 rounded-2xl border border-red-500/30 bg-red-500/10 text-red-300"
            >
              <p className="font-mono text-xs leading-relaxed">{error}</p>
              <button
                type="button"
                onClick={() => setError("")}
                aria-label="Dismiss error"
                className="text-red-300 hover:text-white transition-colors text-sm font-bold"
              >
                ✕
              </button>
            </div>
          )}

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full">
            <div className="flex flex-col gap-2">
              <p className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em]">
                Node Status: {loading ? "Analyzing" : error ? "Error" : "Active"}
              </p>
              <p className="text-white font-mono text-sm tracking-tight break-all">
                {file
                  ? `[BUFFERED]: ${file.name} (${fileType === "video" ? "VIDEO" : "IMAGE"})`
                  : "AWAITING SOURCE..."}
              </p>
            </div>

            <button
              onClick={ask}
              disabled={!file || loading}
              className={`px-16 py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.3em] transition-all duration-500 ${
                file && !loading
                  ? "bg-emerald-600 text-white hover:bg-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.3)] active:scale-95"
                  : "bg-white/5 text-slate-600 cursor-not-allowed"
              }`}
            >
              {loading ? "PROCESSING..." : "Authen-Sight"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default FolderInput;
