import React, { useRef } from "react";
import { Database, Download, FolderOpen, AlertTriangle, X, Globe } from "lucide-react";
import { Player, Coach } from "../types";
import { generateStandaloneHTML } from "../utils/standaloneHtml";

interface BackupToolsModalProps {
  trainees: Player[];
  coaches: Coach[];
  teams: string[];
  leagueName: string;
  appLogo: string;
  onRestore: (data: {
    trainees?: Player[];
    coaches?: Coach[];
    teams?: string[];
    leagueName?: string;
    appLogo?: string;
  }) => void;
  onClose: () => void;
  t: (k: string, sk?: string) => string;
}

export default function BackupToolsModal({
  trainees,
  coaches,
  teams,
  leagueName,
  appLogo,
  onRestore,
  onClose,
  t
}: BackupToolsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Trigger JSON file download
  const handleBackup = () => {
    const backupData = {
      trainees,
      coaches,
      teams,
      leagueName,
      appLogo,
      exportedAt: new Date().toISOString()
    };
    
    const jsonStr = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = `CFC_Academy_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  // Export current list to a single standalone offline-ready HTML5 file
  const handleExportHTML5 = () => {
    try {
      const htmlString = generateStandaloneHTML(trainees, coaches, teams, leagueName, appLogo);
      const blob = new Blob([htmlString], { type: "text/html;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement("a");
      link.href = url;
      link.download = `${leagueName.replace(/[^a-z0-9]/gi, "_")}_Offline_App.html`;
      link.click();
      
      URL.revokeObjectURL(url);
    } catch (e) {
      alert("Failed to compile single-file HTML5 archive!");
    }
  };

  // Import JSON configuration
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (confirm("Are you sure you want to RESTORE? This will overwrite your current local database.")) {
          onRestore(parsed);
          onClose();
        }
      } catch (err) {
        alert(t("alerts", "fileError") || "Failed to parse backup file!");
      }
    };
    reader.readAsText(file);
    e.target.value = ""; // reset file input
  };

  return (
    <div
      className="fixed inset-0 z-[1500] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-[2.5rem] p-8 flex flex-col shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-3">
          <h2 className="text-xl font-black text-white flex items-center gap-2 uppercase tracking-wide font-display">
            <Database className="w-5 h-5 text-indigo-500" />
            {t("backupTools") || "Backup Options"}
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Info warning */}
        <div className="bg-amber-950/20 text-amber-300 border border-amber-900/40 p-4 rounded-2xl mb-6 text-xs flex gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 text-amber-500" />
          <p className="leading-relaxed font-semibold">
            {t("backupToolsWarning")}
          </p>
        </div>

        {/* Option Triggers */}
        <div className="space-y-4">
          <button
            onClick={handleBackup}
            className="w-full py-4 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg hover:shadow-emerald-900/10 transition-all border border-emerald-600"
          >
            <Download className="w-4 h-4" />
            {t("backupToDrive") || "Download JSON Backup"}
          </button>

          <button
            onClick={handleExportHTML5}
            className="w-full py-4 bg-blue-700 hover:bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-900/10 transition-all border border-blue-600"
            title="Generates a single self-contained HTML5 file that runs completely offline with full interactive roster and data"
          >
            <Globe className="w-4 h-4 text-sky-300" />
            {t("exportStandalone") || "Export Standalone HTML5 App"}
          </button>

          <div className="bg-zinc-950 p-5 rounded-2.5xl border border-zinc-850">
            <h3 className="text-zinc-400 font-black mb-3 flex items-center gap-2 uppercase text-[10px] tracking-wider leading-none">
              <FolderOpen className="w-3.5 h-3.5 text-indigo-400" />
              {t("restoreData") || "Restore database"}
            </h3>
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-3 bg-zinc-850 hover:bg-zinc-800 text-indigo-400 hover:text-indigo-300 border border-zinc-800 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              {t("selectFile") || "Select JSON File"}
            </button>
            
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".json"
              onChange={handleFileChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
