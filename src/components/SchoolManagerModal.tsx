import { useState, KeyboardEvent } from "react";
import { School, Plus, Edit2, Check, Trash2, X } from "lucide-react";

interface SchoolManagerModalProps {
  teams: string[];
  onAddTeam: () => void;
  onRenameTeam: (oldName: string, newName: string) => void;
  onDeleteTeam: (name: string) => void;
  onClose: () => void;
  t: (k: string, sk?: string) => string;
}

export default function SchoolManagerModal({
  teams,
  onAddTeam,
  onRenameTeam,
  onDeleteTeam,
  onClose,
  t
}: SchoolManagerModalProps) {
  const [renamingTeam, setRenamingTeam] = useState<{ original: string; current: string }>({
    original: "",
    current: ""
  });

  const handleStartRename = (team: string) => {
    setRenamingTeam({ original: team, current: team });
  };

  const handleApplyRename = (team: string) => {
    const newName = renamingTeam.current.trim();
    if (newName && newName !== team) {
      onRenameTeam(team, newName);
    }
    setRenamingTeam({ original: "", current: "" });
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, team: string) => {
    if (e.key === "Enter") {
      handleApplyRename(team);
    }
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
          <h2 className="text-xl font-black text-white flex items-center gap-2 uppercase tracking-wide">
            <School className="w-5 h-5 text-indigo-500" />
            {t("manageSchools") || "Schools"}
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Schools list */}
        <div className="space-y-3 flex-1 overflow-y-auto pr-1 no-scrollbar max-h-[50vh] mb-6">
          {teams.map((team) => (
            <div
              key={team}
              className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850 flex justify-between items-center group shadow-md"
            >
              {renamingTeam.original === team ? (
                <div className="flex gap-2 w-full">
                  <input
                    autoFocus
                    className="flex-1 bg-zinc-900 border border-zinc-700 px-3.5 py-1.5 rounded-xl text-sm text-white focus:border-indigo-500 focus:outline-none"
                    value={renamingTeam.current}
                    onChange={(e) => setRenamingTeam({ ...renamingTeam, current: e.target.value })}
                    onKeyDown={(e) => handleKeyDown(e, team)}
                  />
                  <button
                    onClick={() => handleApplyRename(team)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl px-3 flex items-center justify-center active:scale-90 transition-transform"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <>
                  <span className="font-bold text-zinc-100 text-sm tracking-wide uppercase">
                    {team}
                  </span>
                  <div className="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleStartRename(team)}
                      className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-all"
                      title="Rename"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteTeam(team)}
                      className="p-1.5 hover:bg-red-950/40 rounded-lg text-zinc-500 hover:text-red-400 transition-all"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}

          {teams.length === 0 && (
            <p className="text-zinc-650 text-xs italic text-center py-8">
              No registered schools. Please add one.
            </p>
          )}
        </div>

        {/* Add Team Button */}
        <button
          onClick={onAddTeam}
          className="w-full py-4.5 bg-white hover:bg-zinc-100 text-zinc-950 rounded-[2rem] font-black uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all shadow-xl"
        >
          <Plus className="w-5 h-5 text-zinc-950" />
          {t("addSchool") || "Add School"}
        </button>
      </div>
    </div>
  );
}
