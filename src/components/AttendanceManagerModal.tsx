import { useState, useMemo } from "react";
import { CalendarCheck, Users, Briefcase, FileText, Check, Search, Share2, FileSpreadsheet, XCircle, Grid, Play } from "lucide-react";
import { Player, Coach } from "../types";

interface AttendanceManagerModalProps {
  trainees: Player[];
  coaches: Coach[];
  teams: string[];
  selectedTeam: string;
  attendanceDate: string;
  setAttendanceDate: (date: string) => void;
  attendanceList: string[]; // present trainee IDs
  setAttendanceList: (ids: string[]) => void;
  coachAttendanceList: string[]; // present coach IDs
  setCoachAttendanceList: (ids: string[]) => void;
  onSubmit: () => void;
  onOpenReport: () => void;
  onClose: () => void;
  t: (k: string, sk?: string) => string;
}

export default function AttendanceManagerModal({
  trainees,
  coaches,
  teams,
  selectedTeam,
  attendanceDate,
  setAttendanceDate,
  attendanceList,
  setAttendanceList,
  coachAttendanceList,
  setCoachAttendanceList,
  onSubmit,
  onOpenReport,
  onClose,
  t
}: AttendanceManagerModalProps) {
  const [attTab, setAttTab] = useState<"trainees" | "coaches">("trainees");
  const [importText, setImportText] = useState("");
  const [searchValue, setSearchValue] = useState("");

  // Filter trainees and coaches based on search parameters
  const filteredList = useMemo(() => {
    const term = searchValue.toLowerCase();
    
    if (attTab === "trainees") {
      return trainees.filter((p) => {
        const nameMatch = (p.name || "").toLowerCase().includes(term);
        const teamMatch = selectedTeam === "全部" || selectedTeam === "All" || selectedTeam === "Semua" || p.team === selectedTeam;
        return nameMatch && teamMatch;
      });
    } else {
      return coaches.filter((c) => {
        const nameMatch = (c.name || "").toLowerCase().includes(term);
        const roleMatch = (c.role || "").toLowerCase().includes(term);
        return nameMatch || roleMatch;
      });
    }
  }, [attTab, trainees, coaches, selectedTeam, searchValue]);

  // Bulk check-in name parsing from pasted text
  const parsePastedNames = () => {
    if (!importText) return;
    const bodyText = importText.toLowerCase();
    
    const sourceData = attTab === "trainees" ? trainees : coaches;
    const matchedIds = sourceData
      .filter((item) => bodyText.includes(item.name.toLowerCase()))
      .map((item) => item.id);

    if (attTab === "trainees") {
      setAttendanceList(matchedIds);
    } else {
      setCoachAttendanceList(matchedIds);
    }
    
    alert(`Detected and checked-in ${matchedIds.length} members based on query!`);
    setImportText("");
  };

  // Toggle checkout for single member
  const handleToggleRecord = (id: string) => {
    if (attTab === "trainees") {
      setAttendanceList(
        attendanceList.includes(id)
          ? attendanceList.filter((x) => x !== id)
          : [...attendanceList, id]
      );
    } else {
      setCoachAttendanceList(
        coachAttendanceList.includes(id)
          ? coachAttendanceList.filter((x) => x !== id)
          : [...coachAttendanceList, id]
      );
    }
  };

  // Check/Uncheck all visible trainees
  const handleToggleSelectAll = () => {
    const visibleIds = filteredList.map((item) => item.id);
    const activeList = attTab === "trainees" ? attendanceList : coachAttendanceList;
    
    const allChecked = visibleIds.every((id) => activeList.includes(id));
    
    if (allChecked) {
      // Uncheck
      const netList = activeList.filter((id) => !visibleIds.includes(id));
      if (attTab === "trainees") setAttendanceList(netList);
      else setCoachAttendanceList(netList);
    } else {
      // Check
      const unionList = Array.from(new Set([...activeList, ...visibleIds]));
      if (attTab === "trainees") setAttendanceList(unionList);
      else setCoachAttendanceList(unionList);
    }
  };

  // Export Daily logs to CSV
  const handleExportCSV = () => {
    let csvContent = "\uFEFFName,Team/School,Status\n";
    const list = attTab === "trainees" ? trainees : coaches;
    const ids = attTab === "trainees" ? attendanceList : coachAttendanceList;

    list.forEach((item) => {
      const isPresent = ids.includes(item.id);
      csvContent += `"${item.name.toUpperCase()}","${(item as any).team || item.role}","${isPresent ? "Present" : "Absent"}"\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `Attendance_${attendanceDate}_${attTab}.csv`;
    link.click();
  };

  // WhatsApp bulk check-in report dispatcher
  const handleWhatsAppBatch = () => {
    const ids = attTab === "trainees" ? attendanceList : coachAttendanceList;
    const list = attTab === "trainees" ? trainees : coaches;
    
    const names = list
      .filter((x) => ids.includes(x.id))
      .map((x, index) => `${index + 1}. ${x.name.toUpperCase()}`);

    let header = "";
    if (attTab === "trainees") {
      header = `🏫 Active School Group: ${
        selectedTeam === "全部" || selectedTeam === "All" || selectedTeam === "Semua" ? "All Groups" : selectedTeam
      }`;
    } else {
      header = `⚽ Coaching Staff`;
    }

    const payload = `*📅 CFC ATTENDANCE REPORT (${attendanceDate})*\n${header}\n*Total Present: ${names.length} Pax*\n\n${
      names.length > 0 ? names.join("\n") : "None checked in."
    }`;

    window.open(`https://wa.me/?text=${encodeURIComponent(payload)}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-[1200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div 
        className="bg-zinc-900 w-full max-w-lg rounded-[2.5rem] border border-zinc-850 shadow-2xl p-6 max-h-[88vh] overflow-y-auto flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-3">
          <h2 className="text-xl font-black text-white flex items-center gap-2 uppercase font-display">
            <CalendarCheck className="w-5 h-5 text-emerald-500" />
            {t("attTitle") || "Attendance Puncher"}
          </h2>
          <div className="flex items-center gap-2.5">
            <input 
              type="date"
              className="bg-zinc-950 border border-zinc-805 text-white text-[11px] font-mono font-black px-3 py-1.5 rounded-xl accent-emerald-500 outline-none cursor-pointer"
              value={attendanceDate}
              onChange={(e) => setAttendanceDate(e.target.value)}
            />
            <button 
              onClick={onClose}
              className="text-zinc-500 hover:text-white p-1"
            >
              <XCircle className="w-5.5 h-5.5" />
            </button>
          </div>
        </div>

        {/* Tab filters */}
        <div className="flex bg-zinc-950 rounded-2xl p-1 mb-4 border border-zinc-850 shrink-0">
          <button 
            onClick={() => setAttTab("trainees")} 
            className={`flex-1 py-3 text-xs font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              attTab === "trainees" ? "bg-emerald-600 text-white shadow-lg shadow-emerald-950/20" : "text-zinc-505"
            }`}
          >
            <Users className="w-4 h-4" />
            {t("attTabTrainees") || "Students"}
          </button>
          
          <button 
            onClick={() => setAttTab("coaches")} 
            className={`flex-1 py-3 text-xs font-black uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 ${
              attTab === "coaches" ? "bg-blue-650 text-white shadow-lg shadow-blue-950/20" : "text-zinc-505"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            {t("attTabCoaches") || "Coaches / Staff"}
          </button>
        </div>

        {/* Dynamic Name Auto-Check Paste Box */}
        <div className="bg-zinc-950 p-4 rounded-3xl border border-zinc-850 mb-4 shrink-0 shadow-inner">
          <label className="text-[9px] text-zinc-500 font-extrabold block mb-2 uppercase tracking-widest leading-none flex items-center gap-1">
            <FileText className="w-3.5 h-3.5 text-indigo-400" />
            {t("attPaste") || "Paste Group Names Registry Text"}
          </label>
          <textarea 
            className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-[11px] font-semibold text-white h-16 mb-2 focus:border-emerald-500 md:h-20 focus:outline-none placeholder-zinc-700" 
            placeholder={t("attPlaceholder") || "Paste raw school rosters, check sheets or chat lists here..."} 
            value={importText} 
            onChange={(e) => setImportText(e.target.value)}
          />
          <button 
            onClick={parsePastedNames} 
            className="w-full py-2 bg-zinc-900 border border-zinc-800 hover:border-emerald-500/30 hover:text-emerald-400 text-zinc-400 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
            title="Parse string text and auto-match matching characters"
          >
            {t("attPasteDesc") || "Identify names in Paste"}
          </button>
        </div>

        {/* Athlete Search Filters */}
        <div className="mb-2 shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input 
              className="w-full bg-zinc-950 border border-zinc-850 rounded-xl text-xs pl-9 pr-3 py-2 text-white focus:border-emerald-500 focus:outline-none" 
              placeholder={t("attSearch") || "Search members..."} 
              value={searchValue} 
              onChange={(e) => setSearchValue(e.target.value)} 
            />
          </div>
        </div>

        {/* Interactive Stats and selection controllers */}
        <div className="flex justify-between items-center mb-2 px-1 shrink-0">
          <span className="text-[10px] text-zinc-500 font-bold uppercase">
            Present: {attTab === "trainees" ? attendanceList.length : coachAttendanceList.length} of {filteredList.length} Selected
          </span>
          <button 
            onClick={handleToggleSelectAll} 
            className="text-[9px] text-zinc-400 hover:text-white bg-zinc-850 hover:bg-zinc-800 border border-zinc-800 px-2.5 py-1 rounded-md uppercase tracking-wider transition-all"
          >
            {t("attToggleAll") || "Invert Checked"}
          </button>
        </div>

        {/* Scrolling list */}
        <div className="flex-1 overflow-y-auto space-y-2 mb-4 pr-1 no-scrollbar min-h-[160px]">
          {filteredList.map((item) => {
            const isChecked = attTab === "trainees" 
              ? attendanceList.includes(item.id) 
              : coachAttendanceList.includes(item.id);
              
            return (
              <div 
                key={item.id} 
                onClick={() => handleToggleRecord(item.id)} 
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer select-none transition-all ${
                  isChecked 
                    ? 'bg-emerald-950/10 border-emerald-500/40 shadow-inner' 
                    : 'bg-zinc-950/30 border-zinc-850 opacity-60 hover:opacity-100 hover:bg-zinc-850/20'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5.5 h-5.5 rounded-lg flex items-center justify-center border transition-colors ${
                    isChecked ? 'bg-emerald-500 border-emerald-500 text-black' : 'border-zinc-700'
                  }`}>
                    {isChecked && <Check className="w-4.5 h-4.5 stroke-[3]" />}
                  </div>
                  
                  <div className="leading-none">
                    <p className="text-xs font-black text-white uppercase tracking-wider">
                      {item.name}
                    </p>
                    <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-tight mt-1.5">
                      {(item as any).team || item.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredList.length === 0 && (
            <div className="text-center text-zinc-650 italic py-10 text-xs">
              No matching profiles found in roster.
            </div>
          )}
        </div>

        {/* Footer controls */}
        <div className="grid grid-cols-5 gap-2.5 shrink-0 pt-3 border-t border-zinc-850">
          <button 
            onClick={onSubmit} 
            className="col-span-2 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl shadow-lg hover:shadow-emerald-950/10 active:scale-95 transition-all text-xs uppercase tracking-widest flex items-center justify-center gap-1"
          >
            <Check className="w-4 h-4" />
            {t("attConfirm") || "Submit Log"}
          </button>
          
          <button 
            onClick={handleWhatsAppBatch} 
            className="flex-1 py-3 bg-[#25D366] hover:bg-[#1da851] text-white rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center" 
            title="Dispatch Check-ins to WhatsApp chat"
          >
            <Share2 className="w-5 h-5" />
          </button>
          
          <button 
            onClick={handleExportCSV} 
            className="flex-1 py-3 bg-zinc-850 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 rounded-xl active:scale-95 transition-all flex items-center justify-center" 
            title="Download CSV database logs for daily registers"
          >
            <FileSpreadsheet className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => {
              onOpenReport();
              onClose();
            }} 
            className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg active:scale-95 transition-all flex items-center justify-center" 
            title="Visualize monthly logs matrix grid spreadsheets"
          >
            <Grid className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
