import { Player, Coach } from "../types";

export function generateStandaloneHTML(
  trainees: Player[],
  coaches: Coach[],
  teams: string[],
  leagueName: string,
  appLogo: string
): string {
  const embeddedData = {
    trainees,
    coaches,
    teams,
    leagueName,
    appLogo,
    exportedAt: new Date().toISOString()
  };

  const strData = JSON.stringify(embeddedData).replace(/<\/script>/g, "<\\/script>");

  return `<!DOCTYPE html>
<html lang="zh">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${leagueName} - Standalone HTML5 APP</title>
    <!-- Dynamic Startup Diagnostic Error Boundary -->
    <script>
        window.addEventListener('error', function(e) {
            console.error('Offline Error:', e);
            var root = document.getElementById('root');
            if (root) {
                root.innerHTML = '<div style="max-width: 480px; margin: 80px auto; padding: 28px; border: 1px solid rgba(239, 68, 68, 0.4); border-radius: 24px; background-color: #0c0a0a; text-align: center; color: #f87171; font-family: sans-serif; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);">' +
                    '<div style="width: 56px; height: 56px; background: rgba(239,68,68,0.1); border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto; color: #ef4444; font-size: 24px; font-weight: bold;">✕</div>' +
                    '<h2 style="font-size: 18px; margin-bottom: 8px; font-weight: 900; letter-spacing: -0.025em; color: #ffffff;">无法编译或运行离线网页系统</h2>' +
                    '<p style="font-size: 13px; color: #a1a1aa; margin-bottom: 20px; line-height: 1.5;">原因可能是网络连接延迟、CDN资源加载失败或存在脚本语法错误。</p>' +
                    '<div style="font-size: 11px; font-family: monospace; background: rgba(0,0,0,0.6); padding: 16px; border-radius: 14px; text-align: left; overflow-x: auto; color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.15); line-height: 1.6; word-break: break-all; max-height: 200px; overflow-y: auto;">' +
                        '<strong>错误信息:</strong> ' + (e.message || 'Unknown compilation structure error.') + '<br>' +
                        '<strong>文件路径:</strong> ' + (e.filename || 'local_file_evaluation') + '<br>' +
                        '<strong>具体行号:</strong> ' + (e.lineno || 'unknown') + ':' + (e.colno || 'unknown') +
                    '</div>' +
                    '<button onclick="window.location.reload()" style="margin-top: 24px; padding: 12px 24px; background-color: #27272a; border: 1px solid #3f3f46; border-radius: 12px; color: #e4e4e7; font-size: 12px; font-weight: bold; cursor: pointer; transition: all 0.2s; outline: none;">重新加载网页</button>' +
                '</div>';
            }
        });
    </script>
    <!-- TailWind CSS & FontAwesome Icons -->
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700;900&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        display: ['Space Grotesk', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                    }
                }
            }
        }
    </script>
    <style>
        body {
            background-color: #09090b;
            color: #f4f4f5;
            font-family: ui-sans-serif, system-ui, sans-serif;
        }
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-zinc-950 text-zinc-100 min-h-screen">
    <div id="root" class="max-w-4xl mx-auto px-4 py-8">
        <!-- Loader / Initial Loading Screen -->
        <div class="flex flex-col items-center justify-center py-24 text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mb-6 font-bold text-center"></div>
            <h1 class="text-xl font-bold font-display tracking-widest text-amber-500">CFC ACADEMY ONLINE</h1>
            <p class="text-xs text-zinc-500 mt-2">Preparing Standalone HTML5 Environment...</p>
        </div>
    </div>

    <!-- Seeded Database Record -->
    <script>
        window.CFC_SEED_DATA = ${strData};
    </script>

    <!-- React and Babel Standalone CDN -->
    <script src="https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@babel/standalone@7.24.7/babel.min.js"></script>

    <!-- App Logic Script -->
    <script type="text/babel">
        const { useState, useEffect, useMemo, useRef } = React;

        // Initialize state with localStorage falling back to embedded Seed Data
        const getInitialData = () => {
            try {
                const cached = localStorage.getItem("cfc_local_db");
                if (cached) {
                    const parsed = JSON.parse(cached);
                    if (parsed.trainees && parsed.trainees.length > 0) {
                        return parsed;
                    }
                }
            } catch (e) {
                console.error("Localstorage cache issue inside HTML5: ", e);
            }
            return window.CFC_SEED_DATA;
        };

        const INITIAL_DB = getInitialData() || {};
        const DEFAULT_TRAINEE_IMAGE = "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=300";

        function StandaloneApp() {
            const [userRole, setUserRole] = useState(null); // 'admin' | 'user' | null
            const [pinInput, setPinInput] = useState("");
            const [trainees, setTrainees] = useState(INITIAL_DB.trainees || []);
            const [coaches, setCoaches] = useState(INITIAL_DB.coaches || []);
            const [teams, setTeams] = useState(INITIAL_DB.teams || []);
            const [leagueName, setLeagueName] = useState(INITIAL_DB.leagueName || "CFC YOUTH ACADEMY");
            const [appLogo, setAppLogo] = useState(INITIAL_DB.appLogo || "");
            
            const [activeTab, setActiveTab] = useState("trainees"); // 'trainees' | 'coaches' | 'backup'
            const [selectedTeam, setSelectedTeam] = useState("全部");
            const [searchTerm, setSearchTerm] = useState("");

            // Modals Visibility
            const [isTraineeModalOpen, setIsTraineeModalOpen] = useState(false);
            const [editingTrainee, setEditingTrainee] = useState(null);
            
            const [isAssessModalOpen, setIsAssessModalOpen] = useState(false);
            const [assessTrainee, setAssessTrainee] = useState(null);
            const [assessStats, setAssessStats] = useState({
                pace: 50, shooting: 50, passing: 50, dribbling: 50, defending: 50, physical: 50
            });
            const [assessComment, setAssessComment] = useState("");

            const [isCoachModalOpen, setIsCoachModalOpen] = useState(false);
            const [editingCoach, setEditingCoach] = useState(null);

            // Backups upload selector ref
            const backupFileRef = useRef(null);

            // Default Forms initialization
            const defaultTraineeForm = {
                id: "",
                name: "",
                category: "U12",
                primaryPosition: "前腰 (CAM)",
                secondaryPosition: "无",
                team: teams[0] || "U12 Team",
                parentName: "",
                phone: "",
                email: "",
                tin: "",
                height: "",
                weight: "",
                image: DEFAULT_TRAINEE_IMAGE,
                stats: { pace: 50, shooting: 50, passing: 50, dribbling: 50, defending: 50, physical: 50 },
                attendance: 100,
                attendedSessions: 0,
                totalSessions: 52,
                attendanceHistory: [],
                feeHistory: {},
                coachComment: ""
            };

            const [traineeForm, setTraineeForm] = useState(defaultTraineeForm);

            const defaultCoachForm = {
                id: "",
                name: "",
                role: "Head Coach",
                rank: "Senior",
                rate: 150,
                phone: "",
                attendanceHistory: [],
                paymentHistory: {}
            };

            const [coachForm, setCoachForm] = useState(defaultCoachForm);

            // Save state updates to localStorage
            const saveToLocal = (newTrainees, newCoaches, newTeams, newLeagueName, newAppLogo) => {
                const payload = {
                    trainees: newTrainees || trainees,
                    coaches: newCoaches || coaches,
                    teams: newTeams || teams,
                    leagueName: newLeagueName || leagueName,
                    appLogo: newAppLogo || appLogo
                };
                localStorage.setItem("cfc_local_db", JSON.stringify(payload));
            };

            // Filters
            const filteredTrainees = useMemo(() => {
                return trainees.filter(t => {
                    const term = searchTerm.toLowerCase();
                    const nameMatch = t.name.toLowerCase().includes(term) || (t.parentName ? t.parentName.toLowerCase().includes(term) : false);
                    const teamMatch = selectedTeam === "全部" || t.team === selectedTeam;
                    return nameMatch && teamMatch;
                });
            }, [trainees, searchTerm, selectedTeam]);

            const filteredCoaches = useMemo(() => {
                return coaches.filter(c => {
                    return c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.role.toLowerCase().includes(searchTerm.toLowerCase());
                });
            }, [coaches, searchTerm]);

            // Authentication PIN submit
            const handlePinSubmit = () => {
                if (pinInput === "8888") {
                    setUserRole("admin");
                } else {
                    alert("PIN 密码错误！请输入 8888");
                }
                setPinInput("");
            };

            // Trainee Punch Clock Attendance
            const toggleAttendance = (traineeId, dateStr) => {
                const updated = trainees.map(t => {
                    if (t.id === traineeId) {
                        let history = [...(t.attendanceHistory || [])];
                        const present = history.some(h => h.date === dateStr);
                        if (present) {
                            history = history.filter(h => h.date !== dateStr);
                        } else {
                            history.push({ date: dateStr, status: "present" });
                        }
                        const app = history.length;
                        const rate = Math.round((app / (t.totalSessions || 52)) * 100);
                        return { ...t, attendanceHistory: history, attendedSessions: app, attendance: rate };
                    }
                    return t;
                });
                setTrainees(updated);
                saveToLocal(updated, null, null, null, null);
            };

            // Trainee Fees Checkbox
            const toggleFeePaid = (traineeId, monthStr) => {
                const updated = trainees.map(t => {
                    if (t.id === traineeId) {
                        const history = { ...(t.feeHistory || {}) };
                        history[monthStr] = !history[monthStr];
                        return { ...t, feeHistory: history };
                    }
                    return t;
                });
                setTrainees(updated);
                saveToLocal(updated, null, null, null, null);
            };

            // Trainee saving / modification
            const handleAddTraineeClick = () => {
                setEditingTrainee(null);
                setTraineeForm({
                    ...defaultTraineeForm,
                    team: teams[0] || "U12 Team"
                });
                setIsTraineeModalOpen(true);
            };

            const handleEditTraineeClick = (trainee) => {
                setEditingTrainee(trainee);
                setTraineeForm({
                    id: trainee.id,
                    name: trainee.name,
                    category: trainee.category || "U12",
                    primaryPosition: trainee.primaryPosition || "前腰 (CAM)",
                    secondaryPosition: trainee.secondaryPosition || "无",
                    team: trainee.team || (teams[0] || "U12 Team"),
                    parentName: trainee.parentName || "",
                    phone: trainee.phone || "",
                    email: trainee.email || "",
                    tin: trainee.tin || "",
                    height: trainee.height || "",
                    weight: trainee.weight || "",
                    image: trainee.image || DEFAULT_TRAINEE_IMAGE,
                    stats: trainee.stats || { pace: 50, shooting: 50, passing: 50, dribbling: 50, defending: 50, physical: 50 },
                    attendance: trainee.attendance || 100,
                    attendedSessions: trainee.attendedSessions || 0,
                    totalSessions: trainee.totalSessions || 52,
                    attendanceHistory: trainee.attendanceHistory || [],
                    feeHistory: trainee.feeHistory || {},
                    coachComment: trainee.coachComment || ""
                });
                setIsTraineeModalOpen(true);
            };

            const handleSaveTrainee = () => {
                if (!traineeForm.name.trim()) return alert("Player Name is required!");
                
                let updated;
                if (editingTrainee) {
                    updated = trainees.map(t => {
                        if (t.id === editingTrainee.id) {
                            return {
                                ...t,
                                ...traineeForm,
                                name: traineeForm.name.toUpperCase().trim()
                            };
                        }
                        return t;
                    });
                } else {
                    const newTrainee = {
                        ...traineeForm,
                        id: "T_" + Math.random().toString(36).substr(2, 9),
                        name: traineeForm.name.toUpperCase().trim()
                    };
                    updated = [...trainees, newTrainee];
                }

                setTrainees(updated);
                saveToLocal(updated, null, null, null, null);
                setIsTraineeModalOpen(false);
            };

            const handleDeleteTrainee = (traineeId) => {
                if (confirm("🔴 WARNING: Are you sure you want to permanently delete this athlete profile? This action is irreversible.")) {
                    const updated = trainees.filter(t => t.id !== traineeId);
                    setTrainees(updated);
                    saveToLocal(updated, null, null, null, null);
                    setIsTraineeModalOpen(false);
                }
            };

            // Custom Skill Assessments Modals
            const handleOpenAssess = (trainee) => {
                setAssessTrainee(trainee);
                setAssessStats(trainee.stats || { pace: 50, shooting: 50, passing: 50, dribbling: 50, defending: 50, physical: 50 });
                setAssessComment(trainee.coachComment || "");
                setIsAssessModalOpen(true);
            };

            const handleSaveAssess = () => {
                if (!assessTrainee) return;
                const updated = trainees.map(t => {
                    if (t.id === assessTrainee.id) {
                        return { 
                            ...t, 
                            stats: assessStats,
                            coachComment: assessComment
                        };
                    }
                    return t;
                });
                setTrainees(updated);
                saveToLocal(updated, null, null, null, null);
                setIsAssessModalOpen(false);
                setAssessTrainee(null);
            };

            // Coach Actions
            const handleAddCoachClick = () => {
                setEditingCoach(null);
                setCoachForm(defaultCoachForm);
                setIsCoachModalOpen(true);
            };

            const handleEditCoachClick = (coach) => {
                setEditingCoach(coach);
                setCoachForm({
                    id: coach.id,
                    name: coach.name,
                    role: coach.role || "Head Coach",
                    rank: coach.rank || "Senior",
                    rate: coach.rate || 150,
                    phone: coach.phone || "",
                    attendanceHistory: coach.attendanceHistory || [],
                    paymentHistory: coach.paymentHistory || {}
                });
                setIsCoachModalOpen(true);
            };

            const handleSaveCoach = () => {
                if (!coachForm.name.trim()) return alert("Coach Name is required!");

                let updated;
                if (editingCoach) {
                    updated = coaches.map(c => {
                        if (c.id === editingCoach.id) {
                            return {
                                ...c,
                                ...coachForm,
                                name: coachForm.name.trim()
                            };
                        }
                        return c;
                    });
                } else {
                    const newCoach = {
                        ...coachForm,
                        id: "C_" + Math.random().toString(36).substr(2, 9),
                        name: coachForm.name.trim()
                    };
                    updated = [...coaches, newCoach];
                }

                setCoaches(updated);
                saveToLocal(null, updated, null, null, null);
                setIsCoachModalOpen(false);
            };

            const handleDeleteCoach = (coachId) => {
                if (confirm("🔴 Are you sure you want to delete this Coach Profile?")) {
                    const updated = coaches.filter(c => c.id !== coachId);
                    setCoaches(updated);
                    saveToLocal(null, updated, null, null, null);
                    setIsCoachModalOpen(false);
                }
            };

            const toggleCoachAttendance = (coachId, dateStr) => {
                const updated = coaches.map(c => {
                    if (c.id === coachId) {
                        let history = [...(c.attendanceHistory || [])];
                        const present = history.some(h => h.date === dateStr);
                        if (present) {
                            history = history.filter(h => h.date !== dateStr);
                        } else {
                            history.push({ date: dateStr, status: "present" });
                        }
                        return { ...c, attendanceHistory: history };
                    }
                    return c;
                });
                setCoaches(updated);
                saveToLocal(null, updated, null, null, null);
            };

            const toggleCoachPayment = (coachId, monthStr) => {
                const updated = coaches.map(c => {
                    if (c.id === coachId) {
                        const payments = { ...(c.paymentHistory || {}) };
                        const isPaid = payments[monthStr]?.status === "paid";
                        payments[monthStr] = { status: isPaid ? "unpaid" : "paid" };
                        return { ...c, paymentHistory: payments };
                    }
                    return c;
                });
                setCoaches(updated);
                saveToLocal(null, updated, null, null, null);
            };

            // Offline In-App Backups Import/Export Engine
            const handleExportDataJSON = () => {
                const data = {
                    trainees,
                    coaches,
                    teams,
                    leagueName,
                    appLogo,
                    backupType: "CFC_Offline_Full_Backup",
                    exportedAt: new Date().toISOString()
                };
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "CFC_Offline_Backup_" + new Date().toISOString().slice(0, 10) + ".json";
                link.click();
                URL.revokeObjectURL(url);
            };

            const handleImportDataJSON = (e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const data = JSON.parse(event.target.result);
                        if (confirm("Restore from Backup? This will replace your current offline trainees and coaches data.")) {
                            if (data.trainees) setTrainees(data.trainees);
                            if (data.coaches) setCoaches(data.coaches);
                            if (data.teams) setTeams(data.teams);
                            if (data.leagueName) setLeagueName(data.leagueName);
                            if (data.appLogo) setAppLogo(data.appLogo);

                            // Save immediately to localstorage
                            const payload = {
                                trainees: data.trainees || trainees,
                                coaches: data.coaches || coaches,
                                teams: data.teams || teams,
                                leagueName: data.leagueName || leagueName,
                                appLogo: data.appLogo || appLogo
                            };
                            localStorage.setItem("cfc_local_db", JSON.stringify(payload));
                            alert("Database Restored Successfully!");
                        }
                    } catch (err) {
                        alert("Invalid backup file format!");
                    }
                };
                reader.readAsText(file);
                e.target.value = ""; // Reset file selector
            };

            // Gatekeeper Mode Screen
            if (userRole === null) {
                return (
                    <div className="min-h-[85vh] flex flex-col items-center justify-center text-center px-4">
                        <div className="w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mb-8 shadow-xl">
                            {appLogo ? (
                                <img src={appLogo} className="w-full h-full object-contain p-2 rounded-xl" />
                            ) : (
                                <i className="fa-solid fa-school text-amber-500 text-3xl"></i>
                            )}
                        </div>
                        <h2 className="text-3xl font-black font-display text-white tracking-widest uppercase mb-1">{leagueName}</h2>
                        <p className="text-[10px] text-zinc-500 font-black tracking-widest uppercase mb-12">PORTABLE OFFLINE HTML5 APP</p>
                        
                        <div className="w-full max-w-sm bg-zinc-900 border border-zinc-850 p-6 rounded-3xl shadow-2xl">
                            <h3 className="text-sm font-black text-amber-500 uppercase tracking-wider mb-4">Master Login Required</h3>
                            <input 
                                type="password" 
                                className="w-full bg-black border border-zinc-800 rounded-2xl py-3 px-4 text-center text-white tracking-widest placeholder-zinc-700 outline-none focus:border-amber-500/50 mb-4 font-mono"
                                placeholder="ENTER PIN CODE (8888)"
                                value={pinInput}
                                onChange={(e) => setPinInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handlePinSubmit()}
                            />
                            <div className="grid grid-cols-2 gap-3">
                                <button 
                                    onClick={handlePinSubmit}
                                    className="py-3 bg-amber-600 hover:bg-amber-500 rounded-xl text-white text-xs font-black uppercase tracking-wider transition-all"
                                >
                                    Log In
                                </button>
                                <button 
                                    onClick={() => setUserRole("user")}
                                    className="py-3 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                                >
                                    Guest Mode
                                </button>
                            </div>
                        </div>
                    </div>
                );
            }

            return (
                <div className="animate-fade-in pb-16">
                    {/* Header */}
                    <div className="flex justify-between items-center pb-6 border-b border-zinc-900 mb-8 mt-4">
                        <div className="flex items-center gap-4.5">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                {appLogo ? (<img src={appLogo} className="w-full h-full object-contain p-1" />) : (<i className="fa-solid fa-school text-amber-500 text-xl"></i>)}
                            </div>
                            <div>
                                <h1 className="text-xl font-black text-white tracking-tight leading-none uppercase">{leagueName}</h1>
                                <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-widest mt-2 flex items-center gap-2">
                                    <span className="text-emerald-500 font-extrabold flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                        OFFLINE ACTIVE
                                    </span>
                                    <span className="text-zinc-650">•</span>
                                    <span>{userRole === 'admin' ? "ADMIN PRIVILEGE" : "GUEST MODE"}</span>
                                </p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setUserRole(null)}
                            className="bg-zinc-900 hover:bg-zinc-880 border border-zinc-800 px-3.5 py-2 rounded-xl text-xs text-zinc-400 font-bold flex items-center gap-1.5 transition-all"
                        >
                            <i className="fa-solid fa-sign-out text-[10px]"></i> Exit
                        </button>
                    </div>

                    {/* Navigation Tabs bar */}
                    <div className="grid grid-cols-3 bg-zinc-900/60 p-1.5 rounded-2xl border border-zinc-850/70 mb-8 max-w-lg">
                        <button 
                            onClick={() => { setActiveTab("trainees"); setSearchTerm(""); }}
                            className={"py-2.5 text-xs font-extrabold uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 transition-all " + (activeTab === "trainees" ? "bg-amber-600/10 text-amber-500 border border-amber-600/20" : "text-zinc-400 hover:text-white")}
                        >
                            <i className="fa-solid fa-users text-[11px]"></i>
                            Trainee Roster
                        </button>
                        <button 
                            onClick={() => { setActiveTab("coaches"); setSearchTerm(""); }}
                            className={"py-2.5 text-xs font-extrabold uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 transition-all " + (activeTab === "coaches" ? "bg-emerald-600/10 text-emerald-500 border border-emerald-600/20" : "text-zinc-400 hover:text-white")}
                        >
                            <i className="fa-solid fa-graduation-cap text-[11px]"></i>
                            Coaching Staff
                        </button>
                        <button 
                            onClick={() => setActiveTab("backup")}
                            className={"py-2.5 text-xs font-extrabold uppercase tracking-wide rounded-xl flex items-center justify-center gap-2 transition-all " + (activeTab === "backup" ? "bg-indigo-600/10 text-indigo-500 border border-indigo-600/20" : "text-zinc-400 hover:text-white")}
                        >
                            <i className="fa-solid fa-database text-[11px]"></i>
                            Backup Tool
                        </button>
                    </div>

                    {/* TRAINEES SECTION */}
                    {activeTab === "trainees" && (
                        <div>
                            {/* Branch Selectors & Search */}
                            <div className="flex flex-col gap-4 mb-6">
                                <div className="flex justify-between items-center">
                                    <div className="text-xs uppercase font-extrabold text-zinc-400 tracking-wider">
                                        Select Branch Academy
                                    </div>
                                    {userRole === "admin" && (
                                        <button 
                                            onClick={handleAddTraineeClick}
                                            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold uppercase tracking-wide rounded-xl flex items-center gap-1.5 transition-all shadow-lg shadow-amber-500/10"
                                        >
                                            <i className="fa-solid fa-plus font-black"></i>
                                            Register Trainee
                                        </button>
                                    )}
                                </div>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                    <button 
                                        onClick={() => setSelectedTeam("全部")}
                                        className={"px-3.5 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider border transition-all " + (selectedTeam === "全部" ? "bg-amber-600/10 text-amber-500 border-amber-500/30" : "bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-white")}
                                    >
                                        All Branches
                                    </button>
                                    {teams.map(t => (
                                        <button 
                                            key={t}
                                            onClick={() => setSelectedTeam(t)}
                                            className={"px-3.5 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider border transition-all " + (selectedTeam === t ? "bg-amber-600/10 text-amber-500 border-amber-500/30" : "bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-white")}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>

                                <div className="relative">
                                    <i className="fa-solid fa-search absolute left-4 top-3.5 text-zinc-500 text-xs"></i>
                                    <input 
                                        type="text" 
                                        placeholder="Search trainee name, parent name..." 
                                        className="w-full bg-zinc-900 border border-zinc-850 rounded-2xl py-3 pl-10 pr-4 text-xs text-white outline-none focus:border-amber-500/50"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>

                            {/* Active Trainee List */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredTrainees.map(p => {
                                    const statsValues = Object.values(p.stats || {});
                                    const avg = statsValues.reduce((a, b) => a + Number(b), 0) / (statsValues.length || 1);
                                    let grade = "C";
                                    if (avg >= 90) grade = "S";
                                    else if (avg >= 80) grade = "A";
                                    else if (avg >= 70) grade = "B";

                                    return (
                                        <div 
                                            key={p.id}
                                            className="bg-zinc-900/40 border border-zinc-900/80 hover:border-zinc-800 rounded-3xl p-5 shadow-lg flex flex-col justify-between transition-all"
                                        >
                                            <div className="flex gap-4">
                                                {/* Profile Photo */}
                                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-black border border-zinc-850 shrink-0">
                                                    <img 
                                                        src={p.image || DEFAULT_TRAINEE_IMAGE} 
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => { e.target.src = DEFAULT_TRAINEE_IMAGE; }}
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <h3 className="font-extrabold text-sm text-white tracking-wide uppercase leading-tight truncate">{p.name}</h3>
                                                            <p className="text-[10px] text-zinc-400 font-bold uppercase mt-1">
                                                                {p.category} • {p.primaryPosition}
                                                            </p>
                                                        </div>
                                                        <div className="text-center px-2 py-1 bg-amber-500/10 text-amber-500 font-display font-black text-xs tracking-none rounded-lg border border-amber-500/20 leading-none">
                                                            {grade} <span className="text-[8px] font-medium text-zinc-400 block mt-0.5">{Math.round(avg)}</span>
                                                        </div>
                                                    </div>

                                                    <div className="grid grid-cols-2 gap-y-1.5 gap-x-2 mt-4 text-[10px]">
                                                        <div className="text-zinc-500 font-bold uppercase">
                                                            Branch School Name:
                                                            <span className="text-zinc-300 ml-1.5 block font-semibold lowercase truncate">{p.team}</span>
                                                        </div>
                                                        <div className="text-zinc-500 font-bold uppercase">
                                                            Attended Ratio:
                                                            <span className="text-emerald-400 ml-1.5 block font-mono font-bold">{p.attendance}% ({p.attendedSessions}/{p.totalSessions || 52})</span>
                                                        </div>
                                                        <div className="text-zinc-500 font-bold uppercase">
                                                            Guardian Details:
                                                            <span className="text-zinc-300 ml-1.5 block font-semibold truncate">{p.parentName || "Unrecorded"}</span>
                                                        </div>
                                                        <div className="text-zinc-500 font-bold uppercase">
                                                            Contact Line:
                                                            <span className="text-zinc-300 ml-1.5 block font-mono font-bold truncate">{p.phone || "No phone record"}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {p.coachComment && (
                                                <div className="mt-4 p-3 bg-zinc-950 border border-zinc-900 rounded-xl text-[10px] text-zinc-450 italic leading-relaxed">
                                                    💬 <span className="font-bold text-zinc-400 uppercase tracking-tight mr-1">Coach Note:</span> "{p.coachComment}"
                                                </div>
                                            )}

                                            {/* Trainee Footer / Admin Actions panel */}
                                            <div className="mt-4 pt-4 border-t border-zinc-950 flex flex-wrap gap-2 justify-between items-center">
                                                <div className="flex gap-1">
                                                    <button 
                                                        onClick={() => handleOpenAssess(p)}
                                                        className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-880 hover:text-white border border-zinc-850 text-zinc-400 rounded-lg text-[10px] font-extrabold uppercase transition-all"
                                                        title="Assign dynamic technical attribute radar grids"
                                                    >
                                                        <i className="fa-solid fa-chart-bar text-[8px] mr-1"></i> Assess
                                                    </button>
                                                    {userRole === "admin" && (
                                                        <button 
                                                            onClick={() => handleEditTraineeClick(p)}
                                                            className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-880 hover:text-amber-500 border border-zinc-850 text-zinc-400 rounded-lg text-[10px] font-extrabold uppercase transition-all"
                                                        >
                                                            <i className="fa-solid fa-edit text-[8px] mr-1"></i> Profile
                                                        </button>
                                                    )}
                                                </div>

                                                <div className="flex gap-1.5">
                                                    <div className="bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-850 text-center leading-none flex gap-3 text-[10px]">
                                                        {/* Punch toggler */}
                                                        {userRole === "admin" ? (
                                                            <button 
                                                                onClick={() => toggleAttendance(p.id, "2026-06-22")}
                                                                className={"transition-colors font-extrabold hover:text-white uppercase " + (p.attendanceHistory?.some(h => h.date === "2026-06-22") ? "text-emerald-500" : "text-zinc-600")}
                                                            >
                                                                <i className="fa-solid fa-user-check text-[10px] mr-1"></i> Punch
                                                            </button>
                                                        ) : (
                                                            <div className={"font-extrabold uppercase " + (p.attendanceHistory?.some(h => h.date === "2026-06-22") ? "text-emerald-500" : "text-zinc-600")}>
                                                                <i className="fa-solid fa-user-check text-[10px] mr-1"></i> Attendance
                                                            </div>
                                                        )}

                                                        <span className="text-zinc-800 font-normal">|</span>

                                                        {/* Fees check toggler */}
                                                        {userRole === "admin" ? (
                                                            <button 
                                                                onClick={() => toggleFeePaid(p.id, "2026-06")}
                                                                className={"transition-colors font-extrabold hover:text-white uppercase " + (p.feeHistory?.["2026-06"] ? "text-emerald-400" : "text-zinc-600")}
                                                            >
                                                                <i className="fa-solid fa-credit-card mr-1"></i> June Paid
                                                            </button>
                                                        ) : (
                                                            <div className={"font-extrabold uppercase " + (p.feeHistory?.["2026-06"] ? "text-emerald-400" : "text-zinc-600")}>
                                                                <i className="fa-solid fa-credit-card mr-1"></i> June Fees
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    );
                                })}

                                {filteredTrainees.length === 0 && (
                                    <div className="md:col-span-2 text-center py-16 text-zinc-550 text-xs italic">
                                        No trainees match current parameters.
                                    </div>
                                )}
                            </div>
                        </div>
                    )}


                    {/* COACHING STAFF TAB */}
                    {activeTab === "coaches" && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <div className="text-xs uppercase font-extrabold text-zinc-400 tracking-wider">
                                    Coaching Staff Roster
                                </div>
                                {userRole === "admin" && (
                                    <button 
                                        onClick={handleAddCoachClick}
                                        className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold uppercase tracking-wide rounded-xl flex items-center gap-1.5 transition-all shadow-lg shadow-emerald-500/10"
                                    >
                                        <i className="fa-solid fa-box-archive text-[10px]"></i>
                                        Register Coach Staff
                                    </button>
                                )}
                            </div>

                            {/* Search Coaches Bar */}
                            <div className="relative mb-6">
                                <i className="fa-solid fa-search absolute left-4 top-3.5 text-zinc-500 text-xs"></i>
                                <input 
                                    type="text" 
                                    placeholder="Search coaches name, specialized category..." 
                                    className="w-full bg-zinc-900 border border-zinc-850 rounded-2xl py-3 pl-10 pr-4 text-xs text-white outline-none focus:border-emerald-500/50"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>

                            {/* List layout */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filteredCoaches.map(c => {
                                    const punches = c.attendanceHistory?.length || 0;
                                    const totalWage = punches * (c.rate || 150);
                                    const isJunePaid = c.paymentHistory?.["2026-06"]?.status === "paid";

                                    return (
                                        <div 
                                            key={c.id}
                                            className="bg-zinc-900/40 border border-zinc-900/80 hover:border-zinc-800 rounded-3xl p-5 shadow-lg flex flex-col justify-between transition-all"
                                        >
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 bg-zinc-850 border border-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 shrink-0">
                                                            <i className="fa-solid fa-graduation-cap text-lg text-emerald-500"></i>
                                                        </div>
                                                        <div>
                                                            <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">{c.name}</h3>
                                                            <p className="text-[10px] text-zinc-400 font-bold uppercase mt-0.5">{c.role} • {c.rank} Level</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="text-[10px] font-bold text-zinc-500 uppercase">Hourly Wage Rate</div>
                                                        <div className="text-xs font-mono font-black text-emerald-400 mt-0.5">\${c.rate}/session</div>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-2 mt-5 p-3.5 bg-zinc-950 border border-zinc-900 rounded-xl text-[10px] gap-x-4 gap-y-2">
                                                    <div>
                                                        <span className="text-zinc-550 block uppercase tracking-wide">June Sessions Count</span>
                                                        <span className="font-bold text-white font-mono text-[11px] block mt-1">{punches} sessions attended</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-zinc-550 block uppercase tracking-wide">Calculated Wage Payoff</span>
                                                        <span className="font-bold text-emerald-400 font-mono text-[11px] block mt-1">\${totalWage} TOTAL</span>
                                                    </div>
                                                    <div className="col-span-2 mt-1">
                                                        <span className="text-zinc-550 block uppercase tracking-wide">Phone Number:</span>
                                                        <span className="font-bold text-zinc-350 font-mono text-[11px] mt-0.5 block">{c.phone || "No record"}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Action Toggles footer */}
                                            <div className="mt-4 pt-4 border-t border-zinc-950 flex justify-between items-center flex-wrap gap-2">
                                                <div>
                                                    {userRole === "admin" && (
                                                        <button 
                                                            onClick={() => handleEditCoachClick(c)}
                                                            className="px-3 py-1.5 bg-zinc-950 hover:bg-zinc-885 text-zinc-400 hover:text-white border border-zinc-850 rounded-lg text-[9px] uppercase font-bold transition-all"
                                                        >
                                                            <i className="fa-solid fa-edit text-[8px] mr-1"></i> Edit Profile
                                                        </button>
                                                    )}
                                                </div>

                                                <div className="flex gap-1.5 text-[10px]">
                                                    <div className="bg-zinc-950 px-2.5 py-1.5 rounded-lg border border-zinc-850 flex items-center gap-3">
                                                        {userRole === "admin" ? (
                                                            <button 
                                                                onClick={() => toggleCoachAttendance(c.id, "2026-06-22")}
                                                                className={"font-black uppercase tracking-wider transition-colors hover:text-white " + (c.attendanceHistory?.some(h => h.date === "2026-06-22") ? "text-emerald-500" : "text-zinc-650")}
                                                            >
                                                                <i className="fa-solid fa-user-check text-[10px] mr-1"></i> Attend Check
                                                            </button>
                                                        ) : (
                                                            <div className={"font-black uppercase tracking-wider " + (c.attendanceHistory?.some(h => h.date === "2026-06-22") ? "text-emerald-400" : "text-zinc-650")}>
                                                                <i className="fa-solid fa-user-check text-[10px] mr-1"></i> Attended Today
                                                            </div>
                                                        )}

                                                        <span className="text-zinc-850 font-normal">|</span>

                                                        {userRole === "admin" ? (
                                                            <button 
                                                                onClick={() => toggleCoachPayment(c.id, "2026-06")}
                                                                className={"font-black uppercase tracking-wider transition-colors hover:text-white " + (isJunePaid ? "text-emerald-500" : "text-zinc-650")}
                                                            >
                                                                <i className="fa-solid fa-sack-dollar text-[10px] mr-1"></i> Paid
                                                            </button>
                                                        ) : (
                                                            <div className={"font-black uppercase tracking-wider " + (isJunePaid ? "text-emerald-500" : "text-zinc-650")}>
                                                                <i className="fa-solid fa-sack-dollar text-[10px] mr-1"></i> Wage Settled
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    );
                                })}

                                {filteredCoaches.length === 0 && (
                                    <div className="md:col-span-2 text-center py-16 text-zinc-550 text-xs italic">
                                        No coaching staff profiles tracked.
                                    </div>
                                )}
                            </div>
                        </div>
                    )}


                    {/* BACKUP & RESTORE VIEW TAB */}
                    {activeTab === "backup" && (
                        <div className="max-w-md mx-auto bg-zinc-900 border border-zinc-850 p-6 rounded-3xl shadow-xl">
                            <h2 className="text-lg font-black text-white uppercase tracking-wide mb-3 flex items-center gap-2 font-display">
                                <i className="fa-solid fa-database text-indigo-500"></i>
                                Backup & Restores Registry
                            </h2>
                            <p className="text-[11px] text-zinc-500 leading-relaxed mb-6">
                                Offline system state is locally stored within your device's browser sandbox environment. Restoring backups overwrites current local rosters with historical records. Download backups frequently to secure details from cache clearing.
                            </p>

                            <div className="space-y-4">
                                <button 
                                    onClick={handleExportDataJSON}
                                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold uppercase text-[11px] tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all border border-emerald-555"
                                >
                                    <i className="fa-solid fa-download"></i>
                                    Download JSON Database Backup
                                </button>

                                <div className="border-t border-zinc-850/70 pt-4 mt-2">
                                    <h3 className="text-xs uppercase font-extrabold text-zinc-400 mb-2">Upload Backup</h3>
                                    <button 
                                        onClick={() => backupFileRef.current?.click()}
                                        className="w-full py-3.5 bg-zinc-850 hover:bg-zinc-800 text-indigo-400 rounded-xl font-bold uppercase text-[11px] tracking-wider flex items-center justify-center gap-2 border border-zinc-800 transition-all"
                                    >
                                        <i className="fa-solid fa-folder-open text-[11px]"></i>
                                        Select JSON Backup file
                                    </button>
                                    <input 
                                        type="file"
                                        ref={backupFileRef}
                                        className="hidden"
                                        accept=".json"
                                        onChange={handleImportDataJSON}
                                    />
                                </div>
                            </div>
                        </div>
                    )}


                    {/* ========================================================
                        MODALS & POPUPS
                        ======================================================== */}

                    {/* TRAINEE EDIT / ADD MODAL */}
                    {isTraineeModalOpen && (
                        <div className="fixed inset-0 z-[2000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
                            <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto no-scrollbar">
                                <div className="flex justify-between items-center mb-6 pb-2 border-b border-zinc-850">
                                    <h3 className="text-base font-black text-white uppercase tracking-wider">
                                        {editingTrainee ? "Modified Trainee Profile" : "Register New Athlete"}
                                    </h3>
                                    <button 
                                        onClick={() => setIsTraineeModalOpen(false)}
                                        className="text-zinc-500 hover:text-white transition-colors"
                                    >
                                        <i className="fa-solid fa-times text-lg"></i>
                                    </button>
                                </div>

                                <div className="space-y-4 text-xs">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Trainee Name *</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none focus:border-amber-500/50 uppercase"
                                                value={traineeForm.name}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, name: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Branch / Class Division</label>
                                            <select 
                                                className="w-full bg-black border border-zinc-805 text-zinc-300 rounded-xl py-2.5 px-3 outline-none"
                                                value={traineeForm.team}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, team: e.target.value })}
                                            >
                                                {teams.map(t => <option key={t} value={t}>{t}</option>)}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Category Group</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                placeholder="e.g. U12, U10"
                                                value={traineeForm.category}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, category: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Avatar/Photo URL</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.image}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, image: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Primary Position</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.primaryPosition}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, primaryPosition: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Secondary Position</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.secondaryPosition}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, secondaryPosition: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Parent / Guardian</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.parentName}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, parentName: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Guardian Phone</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.phone}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, phone: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Email Link</label>
                                            <input 
                                                type="email" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.email}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Identity Tax TIN</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                placeholder="Registration ID"
                                                value={traineeForm.tin}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, tin: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Height (cm)</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                placeholder="e.g. 155"
                                                value={traineeForm.height}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, height: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Weight (kg)</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                placeholder="e.g. 45"
                                                value={traineeForm.weight}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, weight: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Sessions Checked</label>
                                            <input 
                                                type="number" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.attendedSessions}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, attendedSessions: parseInt(e.target.value) || 0 })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Total Scheduled Seasons</label>
                                            <input 
                                                type="number" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={traineeForm.totalSessions}
                                                onChange={(e) => setTraineeForm({ ...traineeForm, totalSessions: parseInt(e.target.value) || 52 })}
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-zinc-850 flex justify-between items-center gap-3">
                                        {editingTrainee ? (
                                            <button 
                                                type="button"
                                                onClick={() => handleDeleteTrainee(editingTrainee.id)}
                                                className="py-3 px-5 bg-rose-950 hover:bg-rose-900 border border-rose-900/60 text-rose-400 font-bold uppercase rounded-xl transition-all"
                                            >
                                                Delete Athlete
                                            </button>
                                        ) : <div />}

                                        <div className="flex gap-2">
                                            <button 
                                                type="button"
                                                onClick={() => setIsTraineeModalOpen(false)}
                                                className="py-3 px-5 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 font-bold uppercase rounded-xl transition-all"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                type="button"
                                                onClick={handleSaveTrainee}
                                                className="py-3 px-6 bg-amber-500 hover:bg-amber-400 text-black font-extrabold uppercase rounded-xl transition-all"
                                            >
                                                Save Profile
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* INTERACTIVE SKILL ASSESSMENT MODAL */}
                    {isAssessModalOpen && assessTrainee && (
                        <div className="fixed inset-0 z-[2000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
                            <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-3xl p-6 shadow-2xl relative">
                                <div className="flex justify-between items-center mb-6 pb-2 border-b border-zinc-805">
                                    <div>
                                        <h3 className="text-base font-black text-white uppercase tracking-wider">SKILLS ASSESSMENT GRID</h3>
                                        <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">{assessTrainee.name}</p>
                                    </div>
                                    <button 
                                        onClick={() => setIsAssessModalOpen(false)}
                                        className="text-zinc-500 hover:text-white transition-colors"
                                    >
                                        <i className="fa-solid fa-times text-lg"></i>
                                    </button>
                                </div>

                                <div className="space-y-4 text-xs">
                                    {Object.keys(assessStats).map(key => (
                                        <div key={key}>
                                            <div className="flex justify-between font-bold text-zinc-400 mb-1 uppercase text-[10px] tracking-wider">
                                                <span>{key} Parameter</span>
                                                <span className="font-mono text-amber-500">{assessStats[key]} / 99</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="10" 
                                                max="99" 
                                                className="w-full h-1.5 bg-black rounded-lg appearance-none cursor-pointer accent-amber-500"
                                                value={assessStats[key]}
                                                onChange={(e) => setAssessStats({ ...assessStats, [key]: parseInt(e.target.value) || 50 })}
                                            />
                                        </div>
                                    ))}

                                    <div className="mt-2 text-xs">
                                        <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Coach Performance Summary Comment</label>
                                        <textarea 
                                            rows="3"
                                            placeholder="Write customized qualitative feedback for athletic drills..."
                                            className="w-full bg-black border border-zinc-805 rounded-xl py-2 px-3 text-white outline-none focus:border-amber-500/50 resize-none font-sans"
                                            value={assessComment}
                                            onChange={(e) => setAssessComment(e.target.value)}
                                        />
                                    </div>

                                    <div className="pt-6 border-t border-zinc-850 flex justify-end gap-2 mt-4">
                                        <button 
                                            type="button"
                                            onClick={() => setIsAssessModalOpen(false)}
                                            className="py-2.5 px-4 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 font-bold uppercase rounded-xl text-[10px]"
                                        >
                                            Cancel
                                        </button>
                                        <button 
                                            type="button"
                                            onClick={handleSaveAssess}
                                            className="py-2.5 px-5 bg-amber-500 hover:bg-amber-400 text-black font-black uppercase rounded-xl text-[10px]"
                                        >
                                            Save Attributes
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}


                    {/* COACH EDIT / ADD MODAL */}
                    {isCoachModalOpen && (
                        <div className="fixed inset-0 z-[2000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
                            <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-3xl p-6 shadow-2xl relative">
                                <div className="flex justify-between items-center mb-6 pb-2 border-b border-zinc-850">
                                    <h3 className="text-base font-black text-white uppercase tracking-wider">
                                        {editingCoach ? "Modify Coaching Profile" : "Add Coach Profile"}
                                    </h3>
                                    <button 
                                        onClick={() => setIsCoachModalOpen(false)}
                                        className="text-zinc-500 hover:text-white transition-colors"
                                    >
                                        <i className="fa-solid fa-times text-lg"></i>
                                    </button>
                                </div>

                                <div className="space-y-4 text-xs">
                                    <div>
                                        <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Coach Full Name *</label>
                                        <input 
                                            type="text" 
                                            className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none focus:border-emerald-500/50"
                                            value={coachForm.name}
                                            onChange={(e) => setCoachForm({ ...coachForm, name: e.target.value })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Role specialty</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                placeholder="e.g. GK Coach, Assistant"
                                                value={coachForm.role}
                                                onChange={(e) => setCoachForm({ ...coachForm, role: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Rank Seniority</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                placeholder="Senior, Junior, Director"
                                                value={coachForm.rank}
                                                onChange={(e) => setCoachForm({ ...coachForm, rank: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Rate per Session (\$)</label>
                                            <input 
                                                type="number" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={coachForm.rate}
                                                onChange={(e) => setCoachForm({ ...coachForm, rate: parseInt(e.target.value) || 120 })}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-zinc-500 font-bold block mb-1.5 uppercase">Phone number</label>
                                            <input 
                                                type="text" 
                                                className="w-full bg-black border border-zinc-805 rounded-xl py-2.5 px-3 text-white outline-none"
                                                value={coachForm.phone}
                                                onChange={(e) => setCoachForm({ ...coachForm, phone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-zinc-850 flex justify-between items-center gap-2 mt-4">
                                        {editingCoach ? (
                                            <button 
                                                type="button"
                                                onClick={() => handleDeleteCoach(editingCoach.id)}
                                                className="py-2.5 px-4 bg-rose-950 text-rose-450 hover:bg-rose-900 border border-rose-900/40 rounded-xl font-bold uppercase text-[10px]"
                                            >
                                                Delete Coach
                                            </button>
                                        ) : <div />}

                                        <div className="flex gap-2">
                                            <button 
                                                type="button"
                                                onClick={() => setIsCoachModalOpen(false)}
                                                className="py-2.5 px-4 bg-zinc-800 hover:bg-zinc-750 text-zinc-300 font-semibold uppercase rounded-xl text-[10px]"
                                            >
                                                Cancel
                                            </button>
                                            <button 
                                                type="button"
                                                onClick={handleSaveCoach}
                                                className="py-2.5 px-5 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold uppercase rounded-xl text-[10px]"
                                            >
                                                Save Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}


                    {/* Footer credit */}
                    <footer className="text-center py-12 text-[10px] text-zinc-600 font-bold uppercase tracking-widest border-t border-zinc-900 mt-16 pb-4">
                        CFC Athletics Dev Standalone Engine • Exported at ${new Date().toLocaleDateString()}
                    </footer>
                </div>
            );
        }

        const container = document.getElementById('root');
        const root = ReactDOM.createRoot(container);
        root.render(<StandaloneApp />);
    </script>
</body>
</html>
`;
}
