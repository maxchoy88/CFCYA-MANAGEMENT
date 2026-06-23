import { useState, useMemo } from "react";
import { Coins, Copy, Users, Check, MessageSquare, AlertCircle, FileSpreadsheet, XCircle, Search, CreditCard, ChevronRight, CheckCircle } from "lucide-react";
import { Player } from "../types";
import { BANK_INFO } from "../mockData";

interface FinanceManagerModalProps {
  trainees: Player[];
  financeMonth: string;
  setFinanceMonth: (m: string) => void;
  monthlyFee: number;
  setMonthlyFee: (f: number) => void;
  onToggleFeeStatus: (traineeId: string) => void;
  onToggleAllFeeStatus: (playersToToggle: Player[], targetStatus: boolean) => void;
  onSendReminder: (trainee: Player, msgTemplate: string) => void;
  onClose: () => void;
  t: (k: string, sk?: string) => string;
}

export default function FinanceManagerModal({
  trainees,
  financeMonth,
  setFinanceMonth,
  monthlyFee,
  setMonthlyFee,
  onToggleFeeStatus,
  onToggleAllFeeStatus,
  onSendReminder,
  onClose,
  t
}: FinanceManagerModalProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [msgTemplate, setMsgTemplate] = useState("gentle");

  // Filter trainees based on search input
  const filteredTrainees = useMemo(() => {
    return trainees.filter((trainee) => {
      const nameMatch = (trainee.name || "").toLowerCase().includes(searchTerm.toLowerCase());
      const teamMatch = (trainee.team || "").toLowerCase().includes(searchTerm.toLowerCase());
      return nameMatch || teamMatch;
    });
  }, [trainees, searchTerm]);

  // Compute finance statistics
  const financeSummary = useMemo(() => {
    const paidCount = filteredTrainees.filter(
      (trainee) => trainee.feeHistory?.[financeMonth] === true
    ).length;

    const total = filteredTrainees.length * monthlyFee;
    const paid = paidCount * monthlyFee;
    const pending = total - paid;

    return {
      total,
      paid,
      pending,
      paidCount,
      unpaidCount: filteredTrainees.length - paidCount
    };
  }, [filteredTrainees, financeMonth, monthlyFee]);

  // Copy bank credentials to clipboard safely
  const handleCopyBankInfo = () => {
    const text = `${BANK_INFO.bankName}\nAcc: ${BANK_INFO.accNum}\nHolder: ${BANK_INFO.holder}`;
    
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
      document.execCommand("copy");
      alert(t("alerts", "copied") || "Bank information copied to clipboard!");
    } catch (err) {
      console.error("Copy failed", err);
    }
    document.body.removeChild(textArea);
  };

  // Toggle All paid/unpaid status
  const handleToggleAll = () => {
    const allPaid = filteredTrainees.every(
      (trainee) => trainee.feeHistory?.[financeMonth] === true
    );
    onToggleAllFeeStatus(filteredTrainees, !allPaid);
  };

  // Export finance list to CSV
  const handleExportCSV = () => {
    let csvContent = "\uFEFFName,Team,Status,Amount (RM)\n";
    filteredTrainees.forEach((t) => {
      const isPaid = t.feeHistory?.[financeMonth] === true;
      csvContent += `"${t.name.toUpperCase()}","${t.team}","${isPaid ? "PAID" : "UNPAID"}",${monthlyFee}\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `CFC_Accounts_${financeMonth}.csv`;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-[2rem] p-6 max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-3">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 uppercase font-display">
            <Coins className="w-5 h-5 text-yellow-500 animate-bounce" />
            {t("finTitle") || "Finance Manager"}
          </h2>
          <button 
            onClick={onClose}
            className="text-zinc-500 hover:text-white transition-colors p-1 hover:bg-zinc-800 rounded-lg"
          >
            <ChevronRight className="w-6 h-6 rotate-90" />
          </button>
        </div>

        {/* Bank transfer info card */}
        <div className="bg-yellow-905 border border-yellow-500/20 p-4 rounded-2xl mb-4 flex justify-between items-center relative group shadow-inner">
          <div className="text-xs">
            <p className="font-black text-yellow-500 flex items-center gap-1 uppercase tracking-wider mb-1">
              <CreditCard className="w-3.5 h-3.5" />
              {BANK_INFO.bankName}
            </p>
            <p className="font-mono text-zinc-100 text-sm font-black tracking-wider my-0.5 select-all">
              {BANK_INFO.accNum}
            </p>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight">
              Holder: {BANK_INFO.holder}
            </p>
          </div>
          <button 
            onClick={handleCopyBankInfo} 
            className="bg-yellow-600 hover:bg-yellow-500 text-black px-3.5 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 active:scale-95 shadow-md uppercase tracking-widest text-[10px]"
          >
            <Copy className="w-3.5 h-3.5" />
            {t("finCopy") || "Copy Accounts"}
          </button>
        </div>

        {/* Budget overview counters */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-emerald-950/20 border border-emerald-900/30 p-3 rounded-2xl flex flex-col items-center">
            <span className="text-[9px] text-emerald-400 font-black uppercase tracking-wider mb-0.5">
              {t("finTotal") || "Paid In"}
            </span>
            <span className="text-xl font-mono font-black text-emerald-400">
              RM {financeSummary.paid}
            </span>
            <span className="text-[9px] text-zinc-500 font-bold uppercase">
              ({financeSummary.paidCount} Players)
            </span>
          </div>

          <div className="bg-red-950/20 border border-red-900/30 p-3 rounded-2xl flex flex-col items-center">
            <span className="text-[9px] text-red-400 font-black uppercase tracking-wider mb-0.5">
              {t("finPending") || "Pending Tuition"}
            </span>
            <span className="text-xl font-mono font-black text-rose-400 animate-pulse">
              RM {financeSummary.pending}
            </span>
            <span className="text-[9px] text-zinc-500 font-bold uppercase">
              ({financeSummary.unpaidCount} Outstandings)
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="mb-3 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input 
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl text-xs pl-9 pr-3 py-2.5 text-white focus:border-yellow-500 outline-none" 
            placeholder={t("finSearch") || "Search player list..."} 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>

        {/* Invoices configuration */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-zinc-950 p-2 rounded-xl border border-zinc-850 flex flex-col justify-center px-3.5">
            <span className="text-[8px] text-zinc-500 uppercase font-black tracking-wider block leading-none mb-1">
              Active Month:
            </span>
            <input 
              type="month" 
              className="bg-transparent text-white font-black text-[11px] font-mono outline-none cursor-pointer" 
              value={financeMonth} 
              onChange={(e) => setFinanceMonth(e.target.value)} 
            />
          </div>

          <div className="bg-zinc-950 p-2 rounded-xl border border-zinc-850 flex flex-col justify-center px-3.5">
            <span className="text-[8px] text-zinc-500 uppercase font-black tracking-wider block leading-none mb-1">
              Fee (RM):
            </span>
            <input 
              type="number" 
              className="bg-transparent text-white font-black text-xs font-mono outline-none text-right w-full" 
              value={monthlyFee} 
              onChange={(e) => setMonthlyFee(Math.max(0, parseInt(e.target.value) || 0))} 
            />
          </div>

          <div className="bg-zinc-950 p-2 rounded-xl border border-zinc-850 flex flex-col justify-center px-3">
            <span className="text-[8px] text-zinc-500 uppercase font-black tracking-wider block leading-none mb-1">
              Reminder Tone:
            </span>
            <select 
              className="bg-transparent text-white text-[11px] font-bold outline-none cursor-pointer uppercase" 
              value={msgTemplate} 
              onChange={(e) => setMsgTemplate(e.target.value)}
            >
              <option value="gentle" className="text-black">🌸 Gentle</option>
              <option value="friendly" className="text-black">🤝 Friendly</option>
              <option value="soft" className="text-black">🍃 Soft</option>
              <option value="formal" className="text-black">👔 Formal</option>
            </select>
          </div>
        </div>

        {/* Check all / actions */}
        <div className="flex justify-between items-center mb-2.5 px-1 shrink-0">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
            Display list: {filteredTrainees.length} Athletes
          </span>
          <button 
            onClick={handleToggleAll} 
            className="text-[10px] text-zinc-300 hover:text-white font-black uppercase tracking-widest bg-zinc-850 border border-zinc-800 px-3 py-1.5 rounded-lg active:scale-95 transition-transform flex items-center gap-1"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {t("finToggleAll") || "Toggle All"}
          </button>
        </div>

        {/* Players Tuition Table */}
        <div className="flex-1 overflow-y-auto space-y-2 mb-4 pr-1 no-scrollbar min-h-[180px]">
          {filteredTrainees.map((trainee) => {
            const isPaid = trainee.feeHistory?.[financeMonth] === true;
            return (
              <div 
                key={trainee.id} 
                className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                  isPaid ? 'bg-emerald-950/5 border-emerald-900/10' : 'bg-zinc-950/20 border-zinc-850/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => onToggleFeeStatus(trainee.id)}
                    className={`w-7.5 h-7.5 rounded-xl flex items-center justify-center font-black text-xs transition-all ${
                      isPaid 
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/10' 
                        : 'bg-zinc-900 border border-red-800/40 text-rose-500'
                    }`}
                  >
                    {isPaid ? <Check className="w-4 h-4" /> : "RM"}
                  </button>
                  
                  <div className="leading-none">
                    <p className="text-xs font-black text-white uppercase tracking-wider">
                      {trainee.name}
                    </p>
                    <p className="text-[9px] text-zinc-500 uppercase font-bold tracking-tight mt-1">
                      {trainee.team}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onSendReminder(trainee, msgTemplate)} 
                    className="w-8 h-8 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] flex items-center justify-center active:scale-90 transition-transform border border-[#25D366]/20"
                    title="Dispatch Reminders out to WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </button>
                  
                  <button 
                    onClick={() => onToggleFeeStatus(trainee.id)}
                    className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-colors ${
                      isPaid 
                        ? 'bg-emerald-900/30 border-emerald-500/20 text-emerald-400' 
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-yellow-500 hover:text-yellow-500'
                    }`}
                  >
                    {isPaid ? t("common", "paid") : t("common", "unpaid")}
                  </button>
                </div>
              </div>
            );
          })}

          {filteredTrainees.length === 0 && (
            <div className="text-center text-zinc-650 italic py-12 text-sm flex flex-col items-center justify-center gap-2">
              <AlertCircle className="w-8 h-8 text-zinc-700" />
              {t("noData") || "No Player Data Available"}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <button 
          onClick={handleExportCSV} 
          className="w-full py-3.5 bg-zinc-800 hover:bg-zinc-755 text-white font-black rounded-2xl border border-zinc-700 flex items-center justify-center gap-2 text-xs uppercase tracking-widest shadow-lg active:scale-95 transition-all"
        >
          <FileSpreadsheet className="w-4 h-4" />
          {t("finExport") || "Export CSV Spreadsheet"}
        </button>
      </div>
    </div>
  );
}
