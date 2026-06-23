import { useState, useEffect } from "react";
import { Shield, Users, Check, Delete, Globe } from "lucide-react";

interface AdminPinPadProps {
  lang: string;
  setLang: (lang: string) => void;
  onLoginSuccess: () => void;
  onPlayerMode: () => void;
  t: (k: string, sk?: string) => string;
}

export default function AdminPinPad({
  lang,
  setLang,
  onLoginSuccess,
  onPlayerMode,
  t
}: AdminPinPadProps) {
  const [pinInput, setPinInput] = useState("");
  const ADMIN_PIN = "1413";

  // Check PIN as it is typed
  useEffect(() => {
    if (pinInput.length === 4) {
      const timer = setTimeout(() => {
        if (pinInput === ADMIN_PIN) {
          onLoginSuccess();
          setPinInput("");
        } else {
          alert(t("auth", "wrongPin") || "Wrong PIN!");
          setPinInput("");
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [pinInput, onLoginSuccess, t]);

  const handleKeyPress = (num: string) => {
    if (pinInput.length < 4) {
      setPinInput((prev) => prev + num);
    }
  };

  const handleBackspace = () => {
    setPinInput((prev) => prev.slice(0, -1));
  };

  return (
    <div className="fixed inset-0 bg-black/95 flex flex-col items-center justify-center p-6 z-[2000] animate-fade-in bg-grid">
      <div className="w-full max-w-sm bg-zinc-950 border border-zinc-900 rounded-[2.5rem] p-8 shadow-2xl flex flex-col items-center">
        {/* LOGO AREA */}
        <div className="w-24 h-24 mb-6 rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 flex items-center justify-center shadow-xl p-0.5">
          <div className="w-full h-full rounded-2l bg-gradient-to-tr from-yellow-600 to-amber-400 flex flex-col items-center justify-center">
            <span className="text-black font-black text-2xl tracking-tighter">CFC</span>
            <span className="text-black/80 font-mono text-[9px] font-bold tracking-widest leading-none">YOUTH</span>
          </div>
        </div>

        <h1 className="text-2xl font-black text-white mb-1 uppercase tracking-tight text-center font-display">
          CFC YOUTH ACADEMY
        </h1>
        <p className="text-zinc-500 text-[10px] font-bold tracking-wider mb-8 uppercase text-center">
          {t("auth", "welcome") || "YOUR FUTURE IS NOW!"}
        </p>

        {/* PIN CODE BULLETS */}
        <div className="flex justify-center gap-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`w-4.5 h-4.5 rounded-full transition-all duration-300 ${
                i < pinInput.length
                  ? "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)] scale-110"
                  : "bg-zinc-805 border border-zinc-800"
              }`}
            />
          ))}
        </div>

        {/* KEYPAD GRID */}
        <div className="grid grid-cols-3 gap-3.5 w-full max-w-[280px]">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button
              key={n}
              onClick={() => handleKeyPress(n.toString())}
              className="py-3.5 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 hover:border-zinc-700 text-white font-black text-xl rounded-2xl active:scale-95 transition-all shadow-md font-mono"
            >
              {n}
            </button>
          ))}
          
          <button
            onClick={handleBackspace}
            className="py-3.5 bg-zinc-900/40 border border-zinc-850/50 text-zinc-500 hover:text-white flex items-center justify-center rounded-2xl active:scale-95 transition-all"
          >
            <Delete className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => handleKeyPress("0")}
            className="py-3.5 bg-zinc-900 border border-zinc-850 hover:bg-zinc-800 hover:border-zinc-700 text-white font-black text-xl rounded-2xl active:scale-95 transition-all shadow-md font-mono"
          >
            0
          </button>
          
          <button
            onClick={onPlayerMode}
            className="py-3.5 bg-indigo-950/30 border border-indigo-900/30 text-indigo-400 hover:bg-indigo-900 hover:text-white flex items-center justify-center rounded-2xl active:scale-95 transition-all"
            title="Player Quick Access"
          >
            <Users className="w-5 h-5" />
          </button>
        </div>

        {/* ADMIN MODE INDICATOR */}
        <div className="flex items-center gap-1.5 mt-8 bg-zinc-900/60 border border-zinc-850 px-3.5 py-1.5 rounded-full text-[10px] text-zinc-400 font-bold uppercase tracking-widest shadow-inner">
          <Shield className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
          Admin Passkey Guard
        </div>

        {/* LANGUAGE SWITCHER */}
        <div className="flex justify-center gap-5 mt-6 border-t border-zinc-900 pt-5 w-full">
          {[
            { tag: "zh", icon: "🇨🇳", label: "中文" },
            { tag: "en", icon: "🇬🇧", label: "EN" },
            { tag: "ms", icon: "🇲🇾", label: "MY" }
          ].map((item) => (
            <button
              key={item.tag}
              onClick={() => setLang(item.tag)}
              className={`flex items-center gap-1 text-[11px] font-bold transition-all ${
                lang === item.tag
                  ? "text-white scale-105 font-black"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
