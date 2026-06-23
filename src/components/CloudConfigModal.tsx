import { useState } from "react";
import { Cloud, Image, Key, Database, Download, Upload, Trash2, X } from "lucide-react";
import { CloudConfig, ImgConfig } from "../types";

interface CloudConfigModalProps {
  cloudConfig: CloudConfig;
  setCloudConfig: (cfg: CloudConfig) => void;
  isCloudConnected: boolean;
  cloudStatus: string;
  onConnectCloud: () => void;
  onDisconnectCloud: () => void;
  onManualPull: () => void;
  onManualPush: () => void;
  onCreateCloudBin: () => void;
  
  imgConfig: ImgConfig;
  setImgConfig: (cfg: ImgConfig) => void;
  isImgCloudReady: boolean;
  onSaveImgConfig: () => void;
  onTestCloudinary: () => void;
  
  onClose: () => void;
  t: (k: string, sk?: string) => string;
}

export default function CloudConfigModal({
  cloudConfig,
  setCloudConfig,
  isCloudConnected,
  cloudStatus,
  onConnectCloud,
  onDisconnectCloud,
  onManualPull,
  onManualPush,
  onCreateCloudBin,
  
  imgConfig,
  setImgConfig,
  isImgCloudReady,
  onSaveImgConfig,
  onTestCloudinary,
  
  onClose,
  t
}: CloudConfigModalProps) {
  const [tempKey, setTempKey] = useState(cloudConfig.key || "");
  const [tempBin, setTempBin] = useState(cloudConfig.binId || "");
  
  const [tempCloudName, setTempCloudName] = useState(imgConfig.cloudName || "");
  const [tempPreset, setTempPreset] = useState(imgConfig.uploadPreset || "");

  const handleSaveJsonBin = () => {
    setCloudConfig({ key: tempKey.trim(), binId: tempBin.trim() });
    onConnectCloud();
  };

  const handleSaveCloudinary = () => {
    setImgConfig({ cloudName: tempCloudName.trim(), uploadPreset: tempPreset.trim() });
    onSaveImgConfig();
  };

  return (
    <div
      className="fixed inset-0 z-[1500] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-zinc-900 border border-zinc-800 w-full max-w-sm rounded-[2.5rem] p-6 flex flex-col shadow-2xl relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-3">
          <h2 className="text-lg font-black text-white flex items-center gap-2 uppercase">
            <Cloud className="w-5 h-5 text-emerald-500" />
            {t("cloud", "setup") || "Cloud Settings"}
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold">
            {t("cloudDesc") || "Input JSONBin.io keys or use Cloudinary image integrations to enable continuous, cross-device dataset synchronizations."}
          </p>

          {/* JSONBIN SECTION */}
          <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-2xl space-y-3.5">
            <div className="flex justify-between items-center text-[10px] font-black uppercase text-zinc-400 tracking-wider">
              <span className="flex items-center gap-1">
                <Database className="w-3.5 h-3.5 text-indigo-400" />
                JSONBin Database
              </span>
              <span className={`px-2 py-0.5 rounded ${isCloudConnected ? 'bg-indigo-950 text-indigo-400 border border-indigo-900/40 font-mono' : 'bg-zinc-900 text-zinc-600'}`}>
                {cloudStatus || "Local Mode"}
              </span>
            </div>

            <div className="bg-zinc-900 px-3.5 py-2.5 rounded-xl border border-zinc-800">
              <label className="text-[9px] text-zinc-500 block mb-1 font-bold uppercase">X-Master-Key</label>
              <input
                type="password"
                className="w-full bg-transparent text-white font-mono text-sm outline-none focus:outline-none"
                placeholder="X-Master-Key"
                value={tempKey}
                onChange={(e) => setTempKey(e.target.value)}
              />
            </div>

            <div className="bg-zinc-900 px-3.5 py-2.5 rounded-xl border border-zinc-800">
              <label className="text-[9px] text-zinc-500 block mb-1 font-bold uppercase">Bin ID</label>
              <input
                type="text"
                className="w-full bg-transparent text-white font-mono text-sm outline-none focus:outline-none"
                placeholder="Bin ID"
                value={tempBin}
                onChange={(e) => setTempBin(e.target.value)}
              />
            </div>

            {/* Pull / Push Buttons */}
            <div className="flex gap-2">
              <button
                onClick={onManualPull}
                className="flex-1 py-3 bg-emerald-700/25 hover:bg-emerald-700/40 text-emerald-400 font-bold rounded-xl text-[10px] uppercase flex flex-col items-center justify-center gap-1 border border-emerald-900/30 transition-colors"
                title="Overwrite local data with cloud data"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                Pull Cloud
              </button>
              
              <button
                onClick={onManualPush}
                className="flex-1 py-3 bg-indigo-700/25 hover:bg-indigo-700/40 text-indigo-400 font-bold rounded-xl text-[10px] uppercase flex flex-col items-center justify-center gap-1 border border-indigo-900/30 transition-colors"
                title="Overwrite cloud data with local data"
              >
                <Upload className="w-4 h-4 text-indigo-400" />
                Push Cloud
              </button>
            </div>

            <div className="flex gap-2 pt-1 border-t border-zinc-900">
              <button
                onClick={onCreateCloudBin}
                className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 text-[10px] font-bold rounded-xl transition-colors border border-zinc-850"
              >
                {t("cloudCreate") || "Create New Bin"}
              </button>
              
              {isCloudConnected && (
                <button
                  onClick={onDisconnectCloud}
                  className="flex-1 py-2 bg-red-950/20 hover:bg-red-950/40 text-red-400 text-[10px] font-bold rounded-xl transition-all border border-red-950/40"
                >
                  Disconnect
                </button>
              )}
            </div>
          </div>

          {/* CLOUDINARY SECTION */}
          <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-2xl space-y-3">
            <label className="text-[10px] text-zinc-400 font-black uppercase tracking-wider mb-2 block flex items-center gap-1">
              <Image className="w-3.5 h-3.5 text-blue-400" />
              {t("imgCloudSetup") || "Cloudinary Image Hosting"}
            </label>

            <div className="bg-zinc-900 px-3.5 py-2 rounded-xl border border-zinc-300">
              <label className="text-[9px] text-zinc-500 block mb-0.5 font-bold uppercase">{t("imgCloudName") || "Cloud Name"}</label>
              <input
                type="text"
                className="w-full bg-transparent text-white font-mono text-sm outline-none"
                placeholder="Cloud Name"
                value={tempCloudName}
                onChange={(e) => setTempCloudName(e.target.value)}
              />
            </div>

            <div className="bg-zinc-900 px-3.5 py-2 rounded-xl border border-zinc-300">
              <label className="text-[9px] text-zinc-500 block mb-0.5 font-bold uppercase">{t("imgUploadPreset") || "Upload Preset"}</label>
              <input
                type="text"
                className="w-full bg-transparent text-white font-mono text-sm outline-none"
                placeholder="Upload Preset"
                value={tempPreset}
                onChange={(e) => setTempPreset(e.target.value)}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={onTestCloudinary}
                className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 text-[10px] font-bold rounded-xl transition-all border border-zinc-850"
              >
                {t("imgTest") || "Test Pixel"}
              </button>
              
              <button
                onClick={handleSaveCloudinary}
                className="flex-[2] py-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black rounded-xl uppercase tracking-widest active:scale-95 transition-all shadow-md shadow-blue-900/10"
              >
                {t("imgSave") || "Save Settings"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
