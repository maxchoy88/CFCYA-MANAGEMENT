import React, { useState, useEffect, useMemo, useRef } from "react";
import { 
  Users, 
  School, 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Database, 
  Coins, 
  CalendarCheck, 
  UserPlus, 
  ChevronRight, 
  Briefcase, 
  FileSpreadsheet, 
  MessageSquare, 
  TrendingUp, 
  Edit2, 
  Trash2, 
  Share2, 
  Camera, 
  Sparkles, 
  Settings, 
  HelpCircle,
  Clock,
  LogOut,
  Mail,
  Smartphone,
  Award,
  Link2,
  Search,
  XCircle,
  Check
} from "lucide-react";

import { Player, Coach, CloudConfig, ImgConfig } from "./types";
import { 
  INITIAL_TRAINEES, 
  INITIAL_COACHES, 
  INITIAL_TEAMS, 
  CATEGORIES, 
  POSITIONS, 
  COACH_RANKS, 
  COACH_ROLES, 
  DEFAULT_IMAGE, 
  BANK_INFO 
} from "./mockData";

// Import modular components
import AdminPinPad from "./components/AdminPinPad";
import SchoolManagerModal from "./components/SchoolManagerModal";
import BackupToolsModal from "./components/BackupToolsModal";
import CloudConfigModal from "./components/CloudConfigModal";
import FinanceManagerModal from "./components/FinanceManagerModal";
import AttendanceManagerModal from "./components/AttendanceManagerModal";
import CropperModal from "./components/CropperModal";

// Localized languages database
const TRANSLATIONS: Record<string, any> = {
  zh: {
    appTitle: "CFC YOUTH ACADEMY",
    localMode: "本地数据模式",
    cloudMode: "云端同步模式",
    attendanceTool: "考勤打卡",
    financeTool: "学费管理",
    register: "注册学员",
    coachTool: "教练薪资",
    backupTools: "备份/恢复",
    backupToDrive: "备份数据库 (JSON)",
    exportStandalone: "导出独立 HTML5 离线单文件",
    restoreData: "恢复数据库",
    selectFile: "选择 JSON 备份文件",
    backupToolsWarning: "所有数据均保存在您的浏览器本地缓存中。下载 JSON 备份可以保护球员花名册和考勤记录，避免因浏览器清理缓存而导致数据丢失。",
    manageSchools: "管理分校",
    addSchool: "新增分校",
    coachDetails: "考勤明细",
    searchPlaceholder: "在全体花名册中搜索球员姓名、家长电话...",
    noData: "暂无相符的球员数据",
    auth: {
      welcome: "YOUR FUTURE IS NOW!",
      adminMode: "MASTER ADMIN MODE",
      userMode: "PLAYER GUEST MODE",
      wrongPin: "密码不正确，请重新输入！"
    },
    stats: {
      pace: "速度",
      shooting: "射门",
      passing: "传球",
      dribbling: "盘带",
      defending: "防守",
      physical: "体能"
    },
    common: {
      all: "全部球员",
      name: "球员中文/英文名",
      school: "分校学区",
      category: "年龄段组别",
      phone: "家长联系电话",
      email: "电子邮箱 (可选)",
      tin: "TIN纳税识别号",
      parent: "家长姓名",
      secPos: "备用位置",
      comment: "AI 战术评估",
      cancel: "取消",
      save: "保存信息",
      confirm: "确认提交",
      paid: "已交学费",
      unpaid: "学费未交",
      sessionUnit: "课时",
      attendanceRate: "总出勤率",
      attendedCount: "已签到课时",
      totalCycle: "学期总课时",
      monthlySummary: "月份出勤统计",
      height: "身高 (cm)",
      weight: "体重 (kg)"
    },
    coach: {
      list: "教练资料",
      attendance: "出勤打卡",
      finance: "薪资对账",
      register: "注册教练",
      sessions: "出勤课时"
    },
    coachTotalPayout: "本月教练总薪资",
    coachExport: "导出薪资单 (CSV)",
    alerts: {
      deleteConfirm: "确定要永久删除这项数据吗？该操作不可逆。",
      updated: "数据同步成功！",
      fileError: "选中的文件格式错误，请导入合法的备份 JSON 格式。",
      copied: "账户已经成功复制到粘贴板！"
    }
  },
  en: {
    appTitle: "CFC YOUTH ACADEMY",
    localMode: "Offline Mode",
    cloudMode: "Cloud Sychronized",
    attendanceTool: "Attendance",
    financeTool: "Tuitions",
    register: "New Player",
    coachTool: "Coaches",
    backupTools: "Backup / JSON",
    backupToDrive: "Backup Database (JSON)",
    exportStandalone: "Export Standalone HTML5 App",
    restoreData: "Restore Database",
    selectFile: "Select JSON File",
    backupToolsWarning: "Data is saved locally inside your browser's persistent state. Downloading a backup (.json) keeps your player profiles and registers safe from cache clear-outs.",
    manageSchools: "Branches",
    addSchool: "Add Branch",
    coachDetails: "Roster Logs",
    searchPlaceholder: "Search students by name, parents phone numbers...",
    noData: "No players found",
    auth: {
      welcome: "YOUR FUTURE IS NOW!",
      adminMode: "MASTER ADMIN MODE",
      userMode: "PLAYER GUEST MODE",
      wrongPin: "Incorrect Password PIN!"
    },
    stats: {
      pace: "Pace",
      shooting: "Shooting",
      passing: "Passing",
      dribbling: "Dribbling",
      defending: "Defending",
      physical: "Physical"
    },
    common: {
      all: "All Branches",
      name: "Player Full Name",
      school: "School Branch",
      category: "Age Cohort Category",
      phone: "Parent Contacts",
      email: "Email (Optional)",
      tin: "TIN Registration ID",
      parent: "Parent Guardian Name",
      secPos: "Secondary Pos",
      comment: "AI Evaluations",
      cancel: "Cancel",
      save: "Save Roster",
      confirm: "Confirm",
      paid: "PAID",
      unpaid: "UNPAID",
      sessionUnit: "Sessions",
      attendanceRate: "Attendance Rate",
      attendedCount: "Attended Sessions",
      totalCycle: "Total Cycle Sessions",
      monthlySummary: "Log Calendar Matrix",
      height: "Height (cm)",
      weight: "Weight (kg)"
    },
    coach: {
      list: "Profile Sheet",
      attendance: "Check-in log",
      finance: "Payroll Ledgers",
      register: "New Coach",
      sessions: "Assigned Sessions"
    },
    coachTotalPayout: "Coaches Aggregate Payroll",
    coachExport: "Export Payroll CSV",
    alerts: {
      deleteConfirm: "Confirm permanent deletion? This action is irreversible.",
      updated: "Data saved successfully!",
      fileError: "File layout unrecognized. Please choose valid .json backup archives.",
      copied: "OCBC Bank information mapped to clipboard!"
    }
  },
  ms: {
    appTitle: "AKADEMID BELIA CFC",
    localMode: "Mod Tempatan",
    cloudMode: "Mod Awan Sync",
    attendanceTool: "Kehadiran",
    financeTool: "Kewangan Yuran",
    register: "Daftar Pemain",
    coachTool: "Gaji Jurulatih",
    backupTools: "Sandaran JSON",
    backupToDrive: "Sandaran Pangkalan Data (JSON)",
    exportStandalone: "Eksport Aplikasi Tunggal HTML5",
    restoreData: "Pulihkan Pangkalan Data",
    selectFile: "Pilih Fail JSON",
    backupToolsWarning: "Semua data disimpan secara tempatan di dalam memori pelayar anda. Memuat turun sandaran (.json) memastikan data pelatih dan kehadiran selamat daripada dipadam.",
    manageSchools: "Urus Cawangan",
    addSchool: "Tambah Cawangan",
    coachDetails: "Log Perlawanan",
    searchPlaceholder: "Cari pelatih menggunakan nama, telefon bapa...",
    noData: "Tiada data pemain sepadan",
    auth: {
      welcome: "YOUR FUTURE IS NOW!",
      adminMode: "MOD ADMIN UTAMA",
      userMode: "MOD PELAWAT PEMAIN",
      wrongPin: "PIN Laluan Salah!"
    },
    stats: {
      pace: "Kelajuan",
      shooting: "Sepakan",
      passing: "Hantaran",
      dribbling: "Gelecekan",
      defending: "Pertahanan",
      physical: "Fizikal"
    },
    common: {
      all: "Semua Cawangan",
      name: "Nama penuh pemain",
      school: "Urus sekolah",
      category: "Kategori Umur",
      phone: "Telefon Ibu Bapa",
      email: "E-mel (Pilihan)",
      tin: "ID TIN Pendaftaran",
      parent: "Ibu bapa waris",
      secPos: "Posisi Kedua",
      comment: "Ulasan AI Coach",
      cancel: "Batal",
      save: "Simpan Rekod",
      confirm: "Sahkan Pengurusan",
      paid: "LUNAS",
      unpaid: "TERTUNGGAK",
      sessionUnit: "Sesi",
      attendanceRate: "Kadar Kehadiran",
      attendedCount: "Sesi Hadir",
      totalCycle: "Sesi Maksimum",
      monthlySummary: "Sejarah Kehadiran Bulanan",
      height: "Tinggi (cm)",
      weight: "Berat (kg)"
    },
    coach: {
      list: "Profil Jurulatih",
      attendance: "Buku kehadiran",
      finance: "Kewangan Gaji",
      register: "Daftar Jurulatih",
      sessions: "Bilangan Sesi"
    },
    coachTotalPayout: "Gaji Keseluruhan Bulan Ini",
    coachExport: "Eksport Lembaran Gaji CSV",
    alerts: {
      deleteConfirm: "Padamkan maklumat ini secara kekal? Tindakan ini tidak boleh diundur.",
      updated: "Data disandarkan ke pelayan awan!",
      fileError: "Fail tidak disokong. Pastikan fail adalah arkib backup .json yang sah.",
      copied: "Akaun Bank OCBC berjaya disalin!"
    }
  }
};

const JSONBIN_URL = "https://api.jsonbin.io/v3/b";

export default function App() {
  const [userRole, setUserRole] = useState<"admin" | "user" | null>(null);
  const [lang, setLang] = useState<"zh" | "en" | "ms">("zh");

  // Core Data State
  const [trainees, setTrainees] = useState<Player[]>([]);
  const [coaches, setCoaches] = useState<Coach[]>([]);
  const [teams, setTeams] = useState<string[]>(INITIAL_TEAMS);
  const [leagueName, setLeagueName] = useState("CFC YOUTH ACADEMY");
  const [appLogo, setAppLogo] = useState("CFCYA LOGO.jpg");

  // Modals Visibility
  const [isSchoolManagerOpen, setIsSchoolManagerOpen] = useState(false);
  const [isBackupToolsOpen, setIsBackupToolsOpen] = useState(false);
  const [isCloudModalOpen, setIsCloudModalOpen] = useState(false);
  const [isFinanceOpen, setIsFinanceOpen] = useState(false);
  const [isAttendanceOpen, setIsAttendanceOpen] = useState(false);
  const [isMonthlyReportOpen, setIsMonthlyReportOpen] = useState(false);
  
  // Registration Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTrainee, setEditingTrainee] = useState<Player | null>(null);
  const [formData, setFormData] = useState<Omit<Player, "id">>({
    name: "",
    category: "U12",
    primaryPosition: "前腰 (CAM)",
    secondaryPosition: "无",
    team: "",
    parentName: "",
    phone: "",
    email: "",
    tin: "",
    stats: { pace: 50, shooting: 50, passing: 50, dribbling: 50, defending: 50, physical: 50 },
    image: DEFAULT_IMAGE,
    attendance: 100,
    attendedSessions: 0,
    totalSessions: 52,
    attendanceHistory: [],
    feeHistory: {}
  });

  // Database Connection settings
  const [cloudConfig, setCloudConfig] = useState<CloudConfig>({ key: "", binId: "" });
  const [isCloudConnected, setIsCloudConnected] = useState(false);
  const [cloudStatus, setCloudStatus] = useState("");
  const [imgConfig, setImgConfig] = useState<ImgConfig>({ cloudName: "dtlsbbj1v", uploadPreset: "" });
  const [isImgCloudReady, setIsImgCloudReady] = useState(false);

  // Filters State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("全部");

  // Sub Module Coaching View State
  const [isCoachOpen, setIsCoachOpen] = useState(false);
  const [coachView, setCoachView] = useState<"list" | "attendance" | "finance">("list");
  const [coachForm, setCoachForm] = useState({ name: "", phone: "", role: "Assistant", rank: "Junior", rate: 100 });
  const [editingCoach, setEditingCoach] = useState<Coach | null>(null);
  const [expandedCoachId, setExpandedCoachId] = useState<string | null>(null);

  // Bulk Attendance checklist helpers
  const [attendanceDate, setAttendanceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [attendanceList, setAttendanceList] = useState<string[]>([]);
  const [coachAttendanceList, setCoachAttendanceList] = useState<string[]>([]);

  // Finance Months key selection
  const [financeMonth, setFinanceMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [monthlyFee, setMonthlyFee] = useState(60);

  // Visual report cohort selections
  const [reportMonth, setReportMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [reportSchool, setReportSchool] = useState("全部");

  // Bulk add manual calendar logs helpers
  const [historyDateInput, setHistoryDateInput] = useState("");
  const [reportDateInput, setReportDateInput] = useState("");

  // Visual Image Cropping Hooks
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSrc, setCropperSrc] = useState("");
  const [isLogoCrop, setIsLogoCrop] = useState(false);

  // Real-time server side evaluate spinner
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Trigger Language Translator hook
  const t = (k: string, sk?: string) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS["zh"];
    if (sk) return dict[k]?.[sk] || TRANSLATIONS["zh"][k]?.[sk] || sk;
    return dict[k] || TRANSLATIONS["zh"][k] || k;
  };

  // Safe database lists
  const safeTrainees = useMemo(() => Array.isArray(trainees) ? trainees : [], [trainees]);
  const safeCoaches = useMemo(() => Array.isArray(coaches) ? coaches : [], [coaches]);
  const safeTeams = useMemo(() => Array.isArray(teams) ? teams : [], [teams]);

  // Loading database from browser disk on initialization
  useEffect(() => {
    try {
      const local = JSON.parse(localStorage.getItem("cfc_local_db") || "{}");
      setTrainees(local.trainees || INITIAL_TRAINEES);
      setCoaches(local.coaches || INITIAL_COACHES);
      setLeagueName(local.leagueName || "CFC YOUTH ACADEMY");
      setAppLogo(local.appLogo || "CFCYA LOGO.jpg");
      if (local.teams) setTeams(local.teams);
      
      const savedCloudConfig = JSON.parse(localStorage.getItem("cfc_jsonbin_config") || "{}");
      if (savedCloudConfig.binId) {
        setCloudConfig(savedCloudConfig);
        syncFromCloud(savedCloudConfig.key, savedCloudConfig.binId);
      }
      
      const savedImgCloud = JSON.parse(localStorage.getItem("cfc_cloudinary_config") || "{}");
      if (savedImgCloud.cloudName) {
        setImgConfig(savedImgCloud);
        setIsImgCloudReady(true);
      }
    } catch (e) {
      console.error("Local storage sync error:", e);
    }
  }, []);

  // Update central dataset either to local or cloud if enabled
  const updateMainCache = (updated: {
    trainees?: Player[];
    coaches?: Coach[];
    leagueName?: string;
    appLogo?: string;
    teams?: string[];
  }) => {
    const payload = {
      trainees: updated.trainees !== undefined ? updated.trainees : safeTrainees,
      coaches: updated.coaches !== undefined ? updated.coaches : safeCoaches,
      leagueName: updated.leagueName !== undefined ? updated.leagueName : leagueName,
      appLogo: updated.appLogo !== undefined ? updated.appLogo : appLogo,
      teams: updated.teams !== undefined ? updated.teams : safeTeams
    };

    setTrainees(payload.trainees);
    setCoaches(payload.coaches);
    setLeagueName(payload.leagueName);
    setTeams(payload.teams);

    if (updated.appLogo) {
      setAppLogo(updated.appLogo);
      try {
        // change browser favicon or desktop logos dynamically
        document.querySelectorAll("link[rel='icon'], link[rel='apple-touch-icon']").forEach((l: any) => {
          l.href = updated.appLogo;
        });
      } catch (err) {}
    }

    localStorage.setItem("cfc_local_db", JSON.stringify(payload));
    if (isCloudConnected) {
      syncToCloud(payload);
    }
  };

  // Sync pull records from jsonbin
  const syncFromCloud = async (key: string, binId: string) => {
    setCloudStatus("⏳");
    try {
      const res = await fetch(`${JSONBIN_URL}/${binId}/latest`, {
        headers: { "X-Master-Key": key }
      });
      if (res.ok) {
        const json = await res.json();
        updateMainCache(json.record);
        setIsCloudConnected(true);
        setCloudStatus("Sync ✅");
      } else {
        setCloudStatus("Error ❌");
      }
    } catch (e) {
      setCloudStatus("Offline ❌");
    }
  };

  // Sync push records to jsonbin after updating cached metrics
  const syncToCloud = async (payload: any) => {
    if (!isCloudConnected || !cloudConfig.binId) return;
    try {
      const stripped = {
        ...payload,
        trainees: payload.trainees.map((t: Player) => 
          t.image.startsWith("data:") ? { ...t, image: DEFAULT_IMAGE } : t
        )
      };
      
      await fetch(`${JSONBIN_URL}/${cloudConfig.binId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Master-Key": cloudConfig.key
        },
        body: JSON.stringify(stripped)
      });
    } catch (e) {
      console.error("Cloud syncing issue:", e);
    }
  };

  // Setup manually created JSONBin
  const handleConnectCloud = () => {
    localStorage.setItem("cfc_jsonbin_config", JSON.stringify(cloudConfig));
    syncFromCloud(cloudConfig.key, cloudConfig.binId);
  };

  const handleDisconnectCloud = () => {
    if (confirm("Disconnect from cloud synchronization? Data remains kept locally inside your browser.")) {
      setCloudConfig({ key: "", binId: "" });
      localStorage.removeItem("cfc_jsonbin_config");
      setIsCloudConnected(false);
      setCloudStatus("");
    }
  };

  const handleManualPull = () => {
    if (confirm("⚠️ OVERWRITE local database with cloud storage files? This resets unsaved offline edits.")) {
      syncFromCloud(cloudConfig.key, cloudConfig.binId);
      setIsCloudModalOpen(false);
    }
  };

  const handleManualPush = async () => {
    if (confirm("⚠️ OVERWRITE cloud storage data with your local dataset?")) {
      setCloudStatus("⏳");
      try {
        const currentData = {
          trainees: safeTrainees,
          coaches: safeCoaches,
          teams: safeTeams,
          leagueName,
          appLogo
        };
        
        const res = await fetch(`${JSONBIN_URL}/${cloudConfig.binId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "X-Master-Key": cloudConfig.key
          },
          body: JSON.stringify(currentData)
        });

        if (res.ok) {
          setIsCloudConnected(true);
          setCloudStatus("Sync ✅");
          alert("✅ Push successful! Dataset saved to custom bin.");
          setIsCloudModalOpen(false);
        } else {
          throw new Error("JSONBin write failed");
        }
      } catch (err: any) {
        setCloudStatus("Error ❌");
        alert("Failed to push dataset: " + err.message);
      }
    }
  };

  const handleCreateCloudBin = async () => {
    if (!cloudConfig.key) return alert("X-Master-Key is required to generate new cloud binds!");
    try {
      const res = await fetch(JSONBIN_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Master-Key": cloudConfig.key,
          "X-Bin-Private": "true"
        },
        body: JSON.stringify({
          trainees: safeTrainees,
          coaches: safeCoaches,
          teams: safeTeams,
          leagueName,
          appLogo
        })
      });

      if (res.ok) {
        const json = await res.json();
        const generatedId = json.metadata.id;
        const finalConfig = { key: cloudConfig.key, binId: generatedId };
        setCloudConfig(finalConfig);
        localStorage.setItem("cfc_jsonbin_config", JSON.stringify(finalConfig));
        setIsCloudConnected(true);
        setCloudStatus("Sync ✅");
        alert(`Successfully provisioned! Bin ID: ${generatedId}`);
      } else {
        throw new Error("Unable to create bin");
      }
    } catch (e: any) {
      alert("Failed creating cloud database space: " + e.message);
    }
  };

  // Cloudinary image base64 uploader helper
  const uploadToCloudinary = async (base64: string) => {
    if (!imgConfig.cloudName || !imgConfig.uploadPreset) return null;
    const url = `https://api.cloudinary.com/v1_1/${imgConfig.cloudName}/image/upload`;
    const fd = new FormData();
    fd.append("file", base64);
    fd.append("upload_preset", imgConfig.uploadPreset);

    try {
      const res = await fetch(url, { method: "POST", body: fd });
      if (res.ok) {
        const data = await res.json();
        return data.secure_url;
      }
      return null;
    } catch (err) {
      console.error("Cloudinary upload trigger failed:", err);
      return null;
    }
  };

  const handleSaveImgConfig = () => {
    localStorage.setItem("cfc_cloudinary_config", JSON.stringify(imgConfig));
    setIsImgCloudReady(true);
    alert("Cloudinary details saved successfully!");
  };

  const handleTestCloudinary = async () => {
    const testPixel = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==";
    const resUrl = await uploadToCloudinary(testPixel);
    if (resUrl) {
      alert("Cloudinary Connection OK! File URL: " + resUrl);
    } else {
      alert("Test failed. Check your Cloud Name & Upload Preset.");
    }
  };

  // Athlete Profiles Queries
  const filteredTrainees = useMemo(() => {
    return safeTrainees.filter((p) => {
      const targetQuery = searchTerm.toLowerCase();
      const matchQuery = 
        (p.name || "").toLowerCase().includes(targetQuery) ||
        (p.parentName || "").toLowerCase().includes(targetQuery) ||
        (p.phone || "").includes(targetQuery);
        
      const matchSchool = 
        selectedTeam === "全部" || 
        selectedTeam === "All" || 
        selectedTeam === "Semua" || 
        p.team === selectedTeam;

      return matchQuery && matchSchool;
    });
  }, [safeTrainees, searchTerm, selectedTeam]);

  // Form profile edits triggers
  const handleRegisterPlayer = () => {
    setEditingTrainee(null);
    setFormData({
      name: "",
      category: "U12",
      primaryPosition: "前腰 (CAM)",
      secondaryPosition: "无",
      team: safeTeams[0] || "",
      parentName: "",
      phone: "",
      email: "",
      tin: "",
      stats: { pace: 50, shooting: 50, passing: 50, dribbling: 50, defending: 50, physical: 50 },
      image: DEFAULT_IMAGE,
      attendance: 100,
      attendedSessions: 0,
      totalSessions: 52,
      attendanceHistory: [],
      feeHistory: {}
    });
    setIsFormOpen(true);
  };

  const handleEditPlayer = (p: Player) => {
    setEditingTrainee(p);
    setFormData({
      name: p.name,
      category: p.category || "U12",
      primaryPosition: p.primaryPosition || "前腰 (CAM)",
      secondaryPosition: p.secondaryPosition || "无",
      team: p.team || "",
      parentName: p.parentName || "",
      phone: p.phone || "",
      email: p.email || "",
      tin: p.tin || "",
      stats: p.stats || { pace: 50, shooting: 50, passing: 50, dribbling: 50, defending: 50, physical: 50 },
      image: p.image || DEFAULT_IMAGE,
      attendance: p.attendance || 100,
      attendedSessions: p.attendedSessions || 0,
      totalSessions: p.totalSessions || 52,
      attendanceHistory: p.attendanceHistory || [],
      feeHistory: p.feeHistory || {}
    });
    setIsFormOpen(true);
  };

  const handleSaveTrainee = () => {
    if (!formData.name.trim()) return alert("Player Name is required to save profiles!");

    const attendanceRate = Math.min(
      100,
      Math.round((formData.attendedSessions / (formData.totalSessions || 52)) * 100)
    );

    const savingPayload = {
      ...formData,
      name: formData.name.toUpperCase().trim(),
      attendance: attendanceRate
    };

    let nextTraineeSet: Player[];
    if (editingTrainee) {
      nextTraineeSet = safeTrainees.map((item) =>
        item.id === editingTrainee.id ? { ...savingPayload, id: item.id } : item
      );
    } else {
      const newPlayer: Player = {
        ...savingPayload,
        id: Date.now().toString()
      };
      nextTraineeSet = [newPlayer, ...safeTrainees];
    }

    updateMainCache({ trainees: nextTraineeSet });
    setIsFormOpen(false);
  };

  const handleDeleteTrainee = (id: string) => {
    if (confirm(t("alerts", "deleteConfirm"))) {
      const remaining = safeTrainees.filter((x) => x.id !== id);
      updateMainCache({ trainees: remaining });
    }
  };

  // Image upload triggers -> open cropper
  const handleFileSelectorChange = (e: React.ChangeEvent<HTMLInputElement>, isLogo: boolean) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const r = new FileReader();
    r.onload = (event) => {
      setCropperSrc(event.target?.result as string);
      setIsLogoCrop(isLogo);
      setIsCropperOpen(true);
    };
    r.readAsDataURL(file);
    e.target.value = ""; // clear selector
  };

  const handleCropResult = async (croppedBase64: string) => {
    setIsCropperOpen(false);
    
    let pathUrl = croppedBase64;
    // Upload base64 dynamically to Cloudinary if ready
    if (isImgCloudReady) {
      const remoteUrl = await uploadToCloudinary(croppedBase64);
      if (remoteUrl) {
        pathUrl = remoteUrl;
      }
    }

    if (isLogoCrop) {
      updateMainCache({ appLogo: pathUrl });
    } else {
      setFormData((prev) => ({ ...prev, image: pathUrl }));
    }
  };

  // AI Evaluation API trigger proxy call
  const handleGenerateAIEvaluation = async () => {
    if (!formData.name) return alert("Please fill in player name before generating AI diagnostic coaching assessments.");
    setIsAiLoading(true);

    try {
      const res = await fetch("/api/generate-evaluation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          stats: formData.stats,
          primaryPosition: formData.primaryPosition,
          secondaryPosition: formData.secondaryPosition,
          team: formData.team || "DAMANSARA",
          height: formData.height,
          weight: formData.weight,
          category: formData.category
        })
      });

      if (res.ok) {
        const reply = await res.json();
        setFormData((prev) => ({ ...prev, coachComment: reply.comment }));
      } else {
        throw new Error("Network generation error");
      }
    } catch (err) {
      console.error("Coach AI generation issue, falling back:", err);
      // Fallback local calculation as requested
      const avg = (Object.values(formData.stats) as number[]).reduce((a, b) => a + Number(b), 0) / 6;
      let grade = "C";
      if (avg >= 90) grade = "S";
      else if (avg >= 80) grade = "A";
      else if (avg >= 70) grade = "B";

      setFormData((prev) => ({
        ...prev,
        coachComment: `【CFC 战术智评诊断报告】\n\n⭐ 诊断水平: ${grade}级评估 (${Math.round(avg)}分)\n🔥 战术定位: ${formData.primaryPosition}\n\n💬 教练诊断评价：\n"${formData.name.toUpperCase()} 足球基本功良好。他表现出了坚实的出球（${formData.stats.passing}）和运动力储备。近期在防守对抗时，应当注意加强落位与延缓意识。继续保持！"`
      }));
    } finally {
      setIsAiLoading(false);
    }
  };

  // Bulk check-in submit logics
  const handleOpenAttendanceCheck = () => {
    // Populate attendance list with present players for selected day
    const presentPlayers = safeTrainees
      .filter((p) => p.attendanceHistory?.some((h) => h.date === attendanceDate))
      .map((p) => p.id);
      
    const presentCoaches = safeCoaches
      .filter((c) => c.attendanceHistory?.some((h) => h.date === attendanceDate))
      .map((c) => c.id);

    setAttendanceList(presentPlayers);
    setCoachAttendanceList(presentCoaches);
    setIsAttendanceOpen(true);
  };

  const handleSaveAttendanceCheck = () => {
    // Save trainee logs
    const nextTraineeSet = safeTrainees.map((p) => {
      let history = Array.isArray(p.attendanceHistory) ? [...p.attendanceHistory] : [];
      // Wipe present date entry
      history = history.filter((h) => h.date !== attendanceDate);

      if (attendanceList.includes(p.id)) {
        history.push({ date: attendanceDate, status: "present" });
      }

      history.sort((a, b) => b.date.localeCompare(a.date));
      const attendedSessions = history.length;
      const attRate = Math.round((attendedSessions / (p.totalSessions || 52)) * 100);

      return {
        ...p,
        attendanceHistory: history,
        attendedSessions,
        attendance: attRate
      };
    });

    // Save coach logs
    const nextCoachSet = safeCoaches.map((c) => {
      let history = Array.isArray(c.attendanceHistory) ? [...c.attendanceHistory] : [];
      history = history.filter((h) => h.date !== attendanceDate);

      if (coachAttendanceList.includes(c.id)) {
        history.push({ date: attendanceDate, status: "present", school: pSchool(c) });
      }

      return {
        ...c,
        attendanceHistory: history
      };
    });

    updateMainCache({ trainees: nextTraineeSet, coaches: nextCoachSet });
    setIsAttendanceOpen(false);
    alert(t("alerts", "updated") || "Attendance statuses synchronized successfully!");
  };

  const pSchool = (c: Coach) => {
    // Grab first school of selection
    return safeTeams[0] || "DAMANSARA";
  };

  // Teams/School addition and edits triggers
  const handleAddTeamTrigger = () => {
    const nextName = `School ${safeTeams.length + 1}`;
    updateMainCache({ teams: [...safeTeams, nextName] });
  };

  const handleRenameTeamTrigger = (oldName: string, newName: string) => {
    const renamedTeams = safeTeams.map((t) => t === oldName ? newName : t);
    const renamedTrainees = safeTrainees.map((p) => 
      p.team === oldName ? { ...p, team: newName } : p
    );
    updateMainCache({ teams: renamedTeams, trainees: renamedTrainees });
  };

  const handleDeleteTeamTrigger = (name: string) => {
    if (confirm(`Do you wish to delete branch school: ${name}?`)) {
      const filterTeams = safeTeams.filter((t) => t !== name);
      const alignedTrainees = safeTrainees.map((p) => 
        p.team === name ? { ...p, team: "Free Agent" } : p
      );
      updateMainCache({ teams: filterTeams, trainees: alignedTrainees });
    }
  };

  // Finance status triggers
  const handleToggleFeeStatus = (traineeId: string) => {
    const nextTraineeSet = safeTrainees.map((t) => {
      if (t.id === traineeId) {
        const history = { ...t.feeHistory };
        history[financeMonth] = !history[financeMonth];
        return { ...t, feeHistory: history };
      }
      return t;
    });
    updateMainCache({ trainees: nextTraineeSet });
  };

  const handleToggleAllFeeStatus = (playersToToggle: Player[], targetStatus: boolean) => {
    const toggleIds = playersToToggle.map((p) => p.id);
    const nextTraineeSet = safeTrainees.map((t) => {
      if (toggleIds.includes(t.id)) {
        const history = { ...t.feeHistory };
        history[financeMonth] = targetStatus;
        return { ...t, feeHistory: history };
      }
      return t;
    });
    updateMainCache({ trainees: nextTraineeSet });
  };

  // Dispatch individual reminder WhatsApp bills
  const handleSendReminder = (trainee: Player, msgTemplate: string) => {
    const templateMessage = 
      msgTemplate === "friendly" 
        ? "Hello! 👋 Just a quick note regarding {name}'s {month} fees (RM{amount}). If you've already paid, please ignore this. Thanks! ⚽️"
        : msgTemplate === "soft"
        ? "Hi Parents 😊, hope you're well! Just checking on {name}'s {month} fees (RM{amount}). Please settle it when you have a moment. Thanks! ✨"
        : msgTemplate === "formal"
        ? "【CFC FINANCE】Dear Parent, please be informed that {name}'s fees for {month} (RM{amount}) are due. Please arrange for payment. Thank you."
        : "Hi Parents 👋, just a gentle reminder that {name}'s {month} fees (RM{amount}) are pending. Please arrange payment when convenient. Thank you for your support! 🙏🏻";

    let rawPrompt = templateMessage
      .replace("{name}", trainee.name.toUpperCase())
      .replace("{month}", financeMonth)
      .replace("{amount}", monthlyFee.toString());

    // Append banking transfer info
    const bankDetails = `\n\n🏦 OCBC REMITTANCE INFO:\n${BANK_INFO.bankName}\nAcc: ${BANK_INFO.accNum}\nHolder: ${BANK_INFO.holder}\n\nThank you very much. 😊⚽`;
    rawPrompt += bankDetails;

    const phone = trainee.phone ? trainee.phone.replace(/[^0-9]/g, "") : "";
    if (phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(rawPrompt)}`, "_blank");
    } else {
      alert("No phone contact mapped for player!");
    }
  };

  // Restores backup dataset directly
  const handleRestoreDatabase = (restored: any) => {
    updateMainCache({
      trainees: restored.trainees,
      coaches: restored.coaches,
      teams: restored.teams,
      leagueName: restored.leagueName,
      appLogo: restored.appLogo
    });
    alert("Database values restored successfully!");
  };

  // Add individual trainee manual calendar records
  const handleAddCalendarDateRecord = () => {
    if (!historyDateInput) return;
    const historyList = [...(formData.attendanceHistory || [])];
    const exists = historyList.some((h) => h.date === historyDateInput);
    if (exists) return alert("Date check-in record already logged!");

    historyList.push({ date: historyDateInput, status: "present" });
    historyList.sort((a, b) => b.date.compareTo ? b.date.compareTo(a.date) : b.date.localeCompare(a.date));

    setFormData((prev) => ({
      ...prev,
      attendanceHistory: historyList,
      attendedSessions: prev.attendedSessions + 1
    }));
    setHistoryDateInput("");
  };

  const handleDeleteCalendarDateRecord = (dateToRemove: string) => {
    if (!confirm("Are you sure you want to delete this custom training entry?")) return;
    const list = (formData.attendanceHistory || []).filter((h) => h.date !== dateToRemove);
    setFormData((prev) => ({
      ...prev,
      attendanceHistory: list,
      attendedSessions: Math.max(0, prev.attendedSessions - 1)
    }));
  };

  // Coach Payroll calculations
  const payrollData = useMemo(() => {
    let aggregatePayroll = 0;
    const itemsList = safeCoaches.map((c) => {
      const matchingLogs = (c.attendanceHistory || []).filter((h) => 
        h.date && h.date.startsWith(financeMonth)
      );
      const totalAmount = matchingLogs.length * (c.rate || 100);
      const isPaid = c.paymentHistory?.[financeMonth]?.status === "paid";
      if (isPaid) {
        aggregatePayroll += totalAmount;
      }
      return {
        ...c,
        sessionsCount: matchingLogs.length,
        totalAmount,
        isPaid,
        detailsList: matchingLogs.sort((a, b) => b.date.localeCompare(a.date))
      };
    });

    return { list: itemsList, aggregatePayroll };
  }, [safeCoaches, financeMonth]);

  const handleEditCoachTrigger = (c: Coach) => {
    setEditingCoach(c);
    setCoachForm({
      name: c.name,
      phone: c.phone || "",
      role: c.role || "Assistant",
      rank: c.rank || "Junior",
      rate: c.rate || 100
    });
  };

  const handleCancelCoachEdit = () => {
    setEditingCoach(null);
    setCoachForm({ name: "", phone: "", role: "Assistant", rank: "Junior", rate: 100 });
  };

  const handleSaveCoach = () => {
    if (!coachForm.name.trim()) return alert("Coach Name is required!");
    const upperName = coachForm.name.toUpperCase().trim();

    let nextCoaches: Coach[];
    if (editingCoach) {
      nextCoaches = safeCoaches.map((c) => 
        c.id === editingCoach.id 
          ? { ...c, ...coachForm, name: upperName } 
          : c
      );
    } else {
      const newCoach: Coach = {
        id: Date.now().toString(),
        name: upperName,
        role: coachForm.role,
        rank: coachForm.rank,
        rate: coachForm.rate,
        phone: coachForm.phone,
        attendanceHistory: [],
        paymentHistory: {}
      };
      nextCoaches = [...safeCoaches, newCoach];
    }

    updateMainCache({ coaches: nextCoaches });
    handleCancelCoachEdit();
  };

  const handleDeleteCoach = (id: string) => {
    if (confirm("Permanently delete this coach profile record?")) {
      const filtered = safeCoaches.filter((c) => c.id !== id);
      updateMainCache({ coaches: filtered });
    }
  };

  const handleToggleCoachPaidStatus = (coachId: string) => {
    const nextCoaches = safeCoaches.map((c) => {
      if (c.id === coachId) {
        const historyObj = { ...c.paymentHistory };
        const currentPaid = historyObj[financeMonth]?.status === "paid";
        historyObj[financeMonth] = { status: currentPaid ? "unpaid" : "paid" };
        return { ...c, paymentHistory: historyObj };
      }
      return c;
    });
    updateMainCache({ coaches: nextCoaches });
  };

  const handleToggleCoachAttendanceCheck = (coachId: string, checkDate: string, checkSchool: string) => {
    const nextCoaches = safeCoaches.map((c) => {
      if (c.id === coachId) {
        const history = [...(c.attendanceHistory || [])];
        const logged = history.some((h) => h.date === checkDate && h.school === checkSchool);

        let nextHistory: any[];
        if (logged) {
          nextHistory = history.filter((h) => !(h.date === checkDate && h.school === checkSchool));
        } else {
          nextHistory = [...history, { date: checkDate, status: "present", school: checkSchool }];
        }
        return { ...c, attendanceHistory: nextHistory };
      }
      return c;
    });
    updateMainCache({ coaches: nextCoaches });
  };

  const handleDeleteCoachIndividualAttendanceLog = (coachId: string, date: string, schoolValue: string) => {
    if (!confirm("Are you sure you want to delete this checked coaching calendar entry?")) return;
    const nextCoaches = safeCoaches.map((c) => {
      if (c.id === coachId) {
        const nextHistory = (c.attendanceHistory || []).filter((h) => 
          !(h.date === date && h.school === schoolValue)
        );
        return { ...c, attendanceHistory: nextHistory };
      }
      return c;
    });
    updateMainCache({ coaches: nextCoaches });
  };

  // Individual coach invoice Reminders out to WhatsApp
  const handleSendCoachPayrollWhatsAppreminder = (c: any) => {
    const logsDetailsGroupPrp = c.detailsList.map((d: any) => `- ${d.date}: ${d.school || "Unknown"}`).join("\n");
    const statusLabel = c.isPaid ? "PAID ✅" : "PENDING OUTSTANDING ⏳";
    
    const textPrompt = `*⚽ CFC ACADEMY PAYSLIP INDUCTEE*\n👤 Coach Name: ${c.name.toUpperCase()}\n📅 Payroll Month: ${financeMonth}\n\n💵 Rate: RM ${c.rate} / session\n📝 Logged Sessions: ${c.sessionsCount}\n💰 *Aggregate Net Total: RM ${c.totalAmount}*\n⚡ Status: ${statusLabel}\n\n*📌 Detailed Attendance sessions logs:*\n${logsDetailsGroupPrp || "No logs checked."}\n\nThank you for guiding our trainees! ⚽`;
    
    const phone = c.phone ? c.phone.replace(/[^0-9]/g, "") : "";
    if (phone) {
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(textPrompt)}`, "_blank");
    } else {
      alert("No matched coach cell contact mapped.");
    }
  };

  // Individual Player Details WhatsApp Sheet
  const handleSharePlayerReportCard = (player: Player) => {
    const avg = Object.values(player.stats).reduce((a, b) => a + Number(b), 0) / 6;
    const grade = avg >= 95 ? "S" : avg >= 85 ? "A" : avg >= 75 ? "B" : "C";

    const content = `*⚽ CFC ATHTLETICS REPORT EXCLUSIVES*\n\n👤 Trainee Name: ${player.name.toUpperCase()}\n🏡 Cohort: ${player.category} - ${player.team || "Independent"}\n📐 Position: ${player.primaryPosition} (Secondary: ${player.secondaryPosition || 'None'})\n📏 Profile Stats: Height ${player.height || "N/A"}cm | Weight ${player.weight || "N/A"}kg\n\n*📊 Trainee Core Radars Attributes:*\n- Speed (Pace): ${player.stats.pace}\n- Shooting: ${player.stats.shooting}\n- Passing: ${player.stats.passing}\n- Dribbling: ${player.stats.dribbling}\n- Defending: ${player.stats.defending}\n- Physical / Combativity: ${player.stats.physical}\n⭐ *Combat Aggregates (Grade): ${grade}级别*\n\n📈 Attendance Check-ins: ${player.attendance}% (${player.totalSessions} sessions logged)\n💬 Coach Comments:\n${player.coachComment || "Keep training! ⚽"}`;
    
    window.open(`https://wa.me/?text=${encodeURIComponent(content)}`, "_blank");
  };

  // Compute stat radar ratings
  const getStatColor = (value: number) => {
    if (value >= 90) return "text-fuchsia-400 drop-shadow-[0_0_6px_rgba(232,121,249,0.4)]";
    if (value >= 80) return "text-emerald-400 font-extrabold";
    if (value >= 70) return "text-blue-400 font-bold";
    if (value >= 60) return "text-yellow-400";
    return "text-zinc-500";
  };

  const getSABCBadge = (avgScore: number) => {
    if (avgScore >= 90) return "S";
    if (avgScore >= 80) return "A";
    if (avgScore >= 70) return "B";
    if (avgScore >= 60) return "C";
    return "D";
  };

  // Monthly Report Table Log Grid Data
  const reportData = useMemo(() => {
    const list = safeTrainees;
    const targetSchool = reportSchool === "全部" || reportSchool === "All" || reportSchool === "Semua" ? "All" : reportSchool;
    const filteredList = list.filter((p) => targetSchool === "All" || p.team === targetSchool);

    // Grab all dates checks of current month
    const allDates = new Set<string>();
    filteredList.forEach((p) => {
      p.attendanceHistory?.forEach((h) => {
        if (h.date && h.date.startsWith(reportMonth)) {
          allDates.add(h.date);
        }
      });
    });

    const sortedDates = Array.from(allDates).sort();

    const outputRows = filteredList.map((p) => {
      const presenceSet = new Set(
        p.attendanceHistory?.filter((h) => h.date.startsWith(reportMonth)).map((h) => h.date)
      );

      let presentCount = 0;
      sortedDates.forEach((d) => {
        if (presenceSet.has(d)) presentCount++;
      });

      const totalCohortDays = sortedDates.length || 1;
      const ratePercentage = Math.round((presentCount / totalCohortDays) * 100);

      return {
        id: p.id,
        name: p.name,
        team: p.team,
        category: p.category,
        presenceSet,
        presentCount,
        ratePercentage
      };
    });

    return {
      dates: sortedDates,
      rows: outputRows,
      targetSchool
    };
  }, [safeTrainees, reportMonth, reportSchool]);

  const handleToggleReportCell = (playerId: string, checkDate: string) => {
    const targetPlayer = safeTrainees.find((p) => p.id === playerId);
    if (!targetPlayer) return;

    let history = [...(targetPlayer.attendanceHistory || [])];
    const present = history.some((h) => h.date === checkDate);

    if (present) {
      history = history.filter((h) => h.date !== checkDate);
    } else {
      history.push({ date: checkDate, status: "present" });
    }

    history.sort((a, b) => b.date.localeCompare(a.date));
    const attendedSessions = history.length;
    const attRate = Math.round((attendedSessions / (targetPlayer.totalSessions || 52)) * 100);

    const nextTrainees = safeTrainees.map((p) => 
      p.id === playerId 
        ? { ...p, attendanceHistory: history, attendedSessions, attendance: attRate } 
        : p
    );

    updateMainCache({ trainees: nextTrainees });
  };

  const handleBulkAddReportDate = () => {
    if (!reportDateInput) return;
    if (confirm(`Bulk log attendance for date: ${reportDateInput} to all visible players?`)) {
      const targetSchool = reportSchool === "全部" || reportSchool === "All" || reportSchool === "Semua" ? "All" : reportSchool;
      const nextTrainees = safeTrainees.map((p) => {
        if (targetSchool !== "All" && p.team !== targetSchool) return p;

        let history = [...(p.attendanceHistory || [])];
        const logExists = history.some((h) => h.date === reportDateInput);
        
        if (!logExists) {
          history.push({ date: reportDateInput, status: "present" });
          history.sort((a, b) => b.date.localeCompare(a.date));
          const app = history.length;
          const rate = Math.round((app / (p.totalSessions || 52)) * 100);
          return { ...p, attendanceHistory: history, attendedSessions: app, attendance: rate };
        }
        return p;
      });

      updateMainCache({ trainees: nextTrainees });
      setReportDateInput("");
    }
  };

  const handleExportMonthlyReportCSV = () => {
    if (!reportData.rows.length) return alert("Roster spreadsheet represents empty cohorts!");
    
    let csv = "\uFEFFCFC Athletics - Monthly Ledger report\n";
    csv += `Academic Cohort:,${reportData.targetSchool}\n`;
    csv += `Tracking Month:,${reportMonth}\n`;
    csv += `Export timestamp:,${new Date().toLocaleString()}\n\n`;

    const cleanDatesHeader = reportData.dates.map((d) => d.slice(5));
    csv += `Player,Cohort,` + cleanDatesHeader.join(",") + `,Total Present,Rate (%)\n`;

    reportData.rows.forEach((row) => {
      let rLine = `"${row.name.toUpperCase()}","${row.team || row.category}"`;
      reportData.dates.forEach((d) => {
        rLine += row.presenceSet.has(d) ? `,1` : `,`;
      });
      rLine += `,${row.presentCount},${row.ratePercentage}%\n`;
      csv += rLine;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `CFC_Report_${reportData.targetSchool}_${reportMonth}.csv`;
    link.click();
  };

  // Render Admin PIN Pad screen
  if (userRole === null) {
    return (
      <AdminPinPad
        lang={lang}
        setLang={setLang}
        onLoginSuccess={() => setUserRole("admin")}
        onPlayerMode={() => setUserRole("user")}
        t={t}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 pb-24 text-zinc-100 font-sans select-none animate-fade-in">
      
      {/* Visual Accent Top Bar */}
      <div className="h-1 bg-gradient-to-r from-amber-500 via-indigo-600 to-emerald-500 rounded-full mb-6 max-w-7xl mx-auto shadow-md" />

      {/* CORE HEADER COMPONENT */}
      <header className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-8 mt-2 pb-6 border-b border-zinc-900">
        
        {/* LOGO TITLE SECTION */}
        <div className="flex items-center gap-4.5 w-full lg:w-auto shrink-0 select-none">
          <div 
            className="w-16 h-16 rounded-2xl overflow-hidden border border-zinc-805 cursor-pointer bg-zinc-950 flex items-center justify-center relative shadow-lg shadow-black/80 p-1 hover:border-amber-500/40 transition-colors"
            title={userRole === "admin" ? "Upload custom academy emblem (400x400)" : "Youth Academy Tracker Logo"}
            onClick={() => userRole === "admin" && document.getElementById("emblem-uploader")?.click()}
          >
            <img 
              src={appLogo || "CFCYA LOGO.jpg"} 
              alt="Logo" 
              className="w-full h-full object-contain rounded-xl"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://ui-avatars.com/api/?name=CFC&background=d97706&color=fff";
              }}
            />
            {userRole === "admin" && (
              <input 
                type="file" 
                id="emblem-uploader" 
                className="hidden" 
                accept="image/*" 
                onChange={(e) => handleFileSelectorChange(e, true)}
              />
            )}
          </div>

          <div className="leading-none">
            <h1 className="text-2xl font-black text-white tracking-tight uppercase font-display leading-[1] mb-1.5 flex items-center gap-2">
              {leagueName}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-[10px] text-zinc-500 font-black tracking-widest uppercase">
              <span className={`px-2.5 py-0.5 rounded border ${
                userRole === "admin" 
                  ? "bg-amber-950/40 text-amber-500 border-amber-500/20 shadow-md shadow-amber-950/10" 
                  : "bg-zinc-900 border-zinc-800 text-zinc-400"
              }`}>
                {userRole === "admin" ? "Master Admin" : "Guest Mode"}
              </span>

              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-zinc-600" />
                Live UTC Database
              </span>

              <button 
                onClick={() => setUserRole(null)} 
                className="hover:text-rose-400 transition-colors flex items-center gap-1 leading-none font-bold italic"
                title="Log Out of Section"
              >
                <LogOut className="w-3 h-3 text-zinc-500" />
                Exit System
              </button>
            </div>
          </div>
        </div>

        {/* OPERATIONS CONTROLS NAV (ADMIN UNIQUE) */}
        {userRole === "admin" && (
          <div className="grid grid-cols-3 sm:flex flex-wrap gap-2.5 w-full lg:w-auto overflow-hidden">
            <button 
              onClick={() => setIsFinanceOpen(true)}
              className="px-3.5 py-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-yellow-500/20 text-yellow-500 font-black text-[10px] shadow-lg rounded-2xl uppercase transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <Coins className="w-4.5 h-4.5 text-yellow-500" />
              {t("financeTool")}
            </button>
            
            <button 
              onClick={handleOpenAttendanceCheck}
              className="px-3.5 py-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-emerald-500/20 text-emerald-400 font-black text-[10px] shadow-lg rounded-2xl uppercase transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <CalendarCheck className="w-4.5 h-4.5 text-emerald-400" />
              {t("attendanceTool")}
            </button>

            <button 
              onClick={() => {
                setIsCoachOpen(true);
                setCoachView("list");
              }}
              className="px-3.5 py-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-blue-500/20 text-blue-400 font-black text-[10px] shadow-lg rounded-2xl uppercase transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <Briefcase className="w-4.5 h-4.5 text-blue-400" />
              {t("coachTool")}
            </button>

            <button 
              onClick={() => setIsSchoolManagerOpen(true)}
              className="px-3.5 py-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-indigo-500/20 text-indigo-400 font-black text-[10px] shadow-lg rounded-2xl uppercase transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <School className="w-4.5 h-4.5 text-indigo-400" />
              {t("manageSchools")}
            </button>

            <button 
              onClick={() => setIsCloudModalOpen(true)}
              className="px-3.5 py-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-zinc-700 text-zinc-400 font-black text-[10px] shadow-lg rounded-2xl uppercase transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <Settings className="w-4.5 h-4.5 text-zinc-500" />
              Sync Options
            </button>

            <button 
              onClick={() => setIsBackupToolsOpen(true)}
              className="px-3.5 py-3.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 hover:border-orange-500/20 text-orange-400 font-black text-[10px] shadow-lg rounded-2xl uppercase transition-all flex flex-col items-center justify-center gap-1.5"
            >
              <Database className="w-4.5 h-4.5 text-orange-400" />
              {t("backupTools") || "Backup / JSON"}
            </button>

            <button 
              onClick={handleRegisterPlayer}
              className="col-span-3 sm:col-auto px-5 py-3.5 bg-white hover:bg-zinc-100 text-black font-black text-[10px] shadow-2xl rounded-2xl uppercase tracking-widest transition-all flex flex-col sm:flex-row items-center justify-center gap-2 select-none"
            >
              <UserPlus className="w-4.5 h-4.5 text-black" />
              {t("register")}
            </button>
          </div>
        )}
      </header>

      {/* FILTER CONTROLLERS COLUMN */}
      <div className="space-y-4 mb-8">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4.5 top-1/2 -translate-y-1/2 text-zinc-600" />
          <input 
            className="w-full bg-zinc-950 border border-zinc-900 hover:border-zinc-800 text-white rounded-2xl py-4.5 pl-12 pr-6 outline-none focus:border-indigo-500 text-sm font-bold shadow-xl placeholder-zinc-700 transition-colors" 
            placeholder={t("searchPlaceholder")} 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </div>

        {/* Schools branches selector */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1.5 select-none shrink-0">
          {[t("common", "all"), ...(safeTeams || [])].map((item) => (
            <button 
              key={item}
              onClick={() => setSelectedTeam(item)}
              className={`px-4.5 py-2.5 rounded-xl border font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap active:scale-95 ${
                selectedTeam === item 
                  ? 'bg-amber-500 text-zinc-950 border-amber-500 shadow-md shadow-amber-900/10' 
                  : 'bg-zinc-950 text-zinc-550 border-zinc-900'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CARDS PLAYERS GRID */}
      <main className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
        {filteredTrainees.map((p) => {
          // Average stats
          const statsValues = Object.values(p.stats || {}) as number[];
          const avgScore = statsValues.reduce((a, b) => a + Number(b), 0) / (statsValues.length || 1);
          const gradeTier = getSABCBadge(avgScore);
          
          const historyLogs = [...(p.attendanceHistory || [])];
          const lastAttendanceItem = historyLogs.sort((a,b) => b.date.localeCompare(a.date))[0];
          const lastSeenDate = lastAttendanceItem ? lastAttendanceItem.date : "N/A";

          return (
            <div 
              key={p.id}
              className="bg-zinc-950/80 rounded-3xl border border-zinc-900/90 overflow-hidden flex flex-col group hover:border-zinc-700 transition-all shadow-xl relative"
            >
              {/* Profile image with dark overlay */}
              <div className="h-32 relative overflow-hidden select-none">
                <img 
                  src={p.image || DEFAULT_IMAGE} 
                  alt={p.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = DEFAULT_IMAGE;
                  }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                {/* Position and SABC Grade badge overlays */}
                <span className="absolute top-3 left-3 bg-zinc-950/70 border border-zinc-800 text-[9px] font-black tracking-widest px-1.5 py-0.5 rounded text-zinc-400">
                  {p.primaryPosition ? p.primaryPosition.match(/\((.*?)\)/)?.[1] || p.primaryPosition.slice(0, 3) : "N/A"}
                </span>

                <span className={`absolute top-2.5 right-3.5 text-2xl italic font-black text-display ${
                  avgScore >= 90 ? 'text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.5)]' :
                  avgScore >= 80 ? 'text-emerald-400' :
                  avgScore >= 70 ? 'text-blue-400' : 'text-zinc-500'
                }`}>
                  {gradeTier}
                </span>

                {/* Trainee name/cohort tags */}
                <div className="absolute bottom-2.5 left-3.5 right-3.5 truncate">
                  <h3 className="text-sm font-black font-display text-white uppercase tracking-wider leading-none">
                    {p.name}
                  </h3>
                  <p className="text-[8px] text-zinc-500 font-extrabold uppercase mt-1 leading-none tracking-tight">
                    {p.team} • {p.category || "U12"}
                  </p>
                </div>

                {/* Report sharer icon */}
                <button 
                  onClick={() => handleSharePlayerReportCard(p)}
                  className="absolute bottom-2 right-2 w-7 h-7 bg-zinc-950/50 backdrop-blur-md rounded-full border border-zinc-800 hover:bg-emerald-600 hover:text-white hover:border-emerald-500 transition-all flex items-center justify-center text-zinc-400 active:scale-90"
                  title="Share profile statistics report to WhatsApp"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Attributes and bottom statistics logs */}
              <div className="p-3.5 flex-1 flex flex-col text-xs">
                {/* Radars summary attributes metrics */}
                <div className="grid grid-cols-3 gap-1 mb-3 shrink-0">
                  <div className="bg-zinc-900/40 p-1.5 rounded-xl border border-zinc-900 flex flex-col items-center">
                    <span className="text-[8px] text-zinc-600 font-black uppercase tracking-wider">PAC</span>
                    <span className={`font-mono text-[11px] font-black ${getStatColor(p.stats.pace)}`}>{p.stats.pace}</span>
                  </div>
                  <div className="bg-zinc-900/40 p-1.5 rounded-xl border border-zinc-900 flex flex-col items-center">
                    <span className="text-[8px] text-zinc-600 font-black uppercase tracking-wider">SHO</span>
                    <span className={`font-mono text-[11px] font-black ${getStatColor(p.stats.shooting)}`}>{p.stats.shooting}</span>
                  </div>
                  <div className="bg-zinc-900/40 p-1.5 rounded-xl border border-zinc-900 flex flex-col items-center">
                    <span className="text-[8px] text-zinc-600 font-black uppercase tracking-wider">PAS</span>
                    <span className={`font-mono text-[11px] font-black ${getStatColor(p.stats.passing)}`}>{p.stats.passing}</span>
                  </div>
                </div>

                {p.coachComment && (
                  <p className="text-[9px] text-zinc-500 line-clamp-2 italic mb-3">
                    {p.coachComment}
                  </p>
                )}

                <div className="flex justify-between items-center px-0.5 text-[9px] text-zinc-600 font-mono tracking-wider shrink-0 mb-3 uppercase font-semibold">
                  <span>H: {p.height ? p.height : "-"} cm</span>
                  <span>W: {p.weight ? p.weight : "-"} kg</span>
                </div>

                {/* Logs signing attendance metadata */}
                <div className="mt-auto pt-3 border-t border-zinc-900 flex justify-between items-center">
                  <div className="leading-none">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${
                        p.attendance >= 90 ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" :
                        p.attendance >= 70 ? "bg-yellow-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]" : "bg-red-500"
                      }`} />
                      <span className="text-[10px] font-black text-zinc-300 font-mono">
                        {p.attendance || 0}% <span className="text-zinc-600 text-[8px]">({p.attendedSessions}W)</span>
                      </span>
                    </div>
                    <span className="text-[8px] font-mono text-zinc-650 block mt-1 uppercase tracking-tight">
                      Last: {lastSeenDate}
                    </span>
                  </div>

                  {userRole === "admin" && (
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => handleEditPlayer(p)}
                        className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center active:scale-90 transition-all"
                        title="Edit profile settings"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      
                      <button 
                        onClick={() => handleDeleteTrainee(p.id)}
                        className="w-7 h-7 rounded-lg bg-rose-950/20 border border-rose-950/40 text-rose-500/80 hover:text-rose-500 hover:bg-rose-955 flex items-center justify-center active:scale-95 transition-all"
                        title="Delete trainee profile"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {filteredTrainees.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center gap-3 text-zinc-600 select-none">
            <Users className="w-12 h-12 text-zinc-700 animate-pulse" />
            <p className="text-sm font-black uppercase tracking-widest">{t("noData")}</p>
          </div>
        )}
      </main>

      {/* MONTHLY LEDGER MATRIX REPORT GRID */}
      {isMonthlyReportOpen && (
        <div 
          className="fixed inset-0 z-[1400] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsMonthlyReportOpen(false)}
        >
          <div 
            className="bg-zinc-900 border border-zinc-850 w-full max-w-4xl h-[85vh] rounded-[2.5rem] p-6 flex flex-col shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-3">
              <h2 className="text-xl font-black text-white flex items-center gap-2 uppercase tracking-wider font-display">
                <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
                {t("common", "reportTitle") || "Attendance Ledger Report"}
              </h2>
              
              <div className="flex items-center gap-3">
                <div className="flex bg-zinc-950/80 rounded-xl border border-zinc-800 p-1">
                  <input 
                    type="date"
                    className="bg-transparent text-white text-[11px] px-2.5 outline-none w-28 font-mono cursor-pointer"
                    value={reportDateInput}
                    onChange={(e) => setReportDateInput(e.target.value)}
                  />
                  <button 
                    onClick={handleBulkAddReportDate}
                    className="bg-zinc-800 hover:bg-emerald-600 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all"
                    title="Bulk add checked day to all visible player cohort logs"
                  >
                    Bulk Add
                  </button>
                </div>

                <input 
                  type="month"
                  className="bg-zinc-950 text-white px-3.5 py-1.5 rounded-xl border border-zinc-800 text-[11px] font-bold font-mono outline-none cursor-pointer"
                  value={reportMonth}
                  onChange={(e) => setReportMonth(e.target.value)}
                />
                
                <button 
                  onClick={() => setIsMonthlyReportOpen(false)} 
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* School branch filters row inside ledger */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4 pb-2">
              <button 
                onClick={() => setReportSchool("全部")}
                className={`px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all ${
                  reportSchool === "全部" 
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                    : 'bg-zinc-955 border-zinc-850 text-zinc-400'
                }`}
              >
                {t("common", "all")}
              </button>
              {safeTeams.map((team) => (
                <button 
                  key={team}
                  onClick={() => setReportSchool(team)}
                  className={`px-3.5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider border transition-all ${
                    reportSchool === team 
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg' 
                      : 'bg-zinc-955 border-zinc-850 text-zinc-400'
                  }`}
                >
                  {team}
                </button>
              ))}
            </div>

            {/* Active Table Matrix Grid */}
            <div className="flex-1 overflow-auto border border-zinc-850 rounded-2xl bg-black/20">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-zinc-950 sticky top-0 z-10 shadow-lg">
                  <tr className="border-b border-zinc-850">
                    <th className="p-4 text-[10px] font-black text-zinc-550 uppercase tracking-widest bg-zinc-950 sticky left-0 z-25">
                      Name
                    </th>
                    {reportData.dates.map((d) => (
                      <th key={d} className="p-2 text-[10px] font-mono text-zinc-400 text-center min-w-[36px] bg-zinc-950">
                        {d.slice(8)}
                      </th>
                    ))}
                    <th className="p-4 text-[10px] font-black text-zinc-550 uppercase text-center tracking-widest sticky right-0 bg-zinc-950">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900">
                  {reportData.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-zinc-900/40 transition-colors group/row">
                      <td className="p-4 font-black text-white border-r border-zinc-900/40 sticky left-0 bg-zinc-900 z-10 group-hover/row:bg-zinc-850 transition-colors">
                        <div className="truncate w-24 uppercase">{row.name}</div>
                        <div className="text-[8px] text-zinc-500 font-extrabold mt-1 truncate w-24 uppercase font-mono">
                          {row.team} • {row.category}
                        </div>
                      </td>
                      
                      {reportData.dates.map((d) => {
                        const present = row.presenceSet.has(d);
                        return (
                          <td 
                            key={d}
                            onClick={() => handleToggleReportCell(row.id, d)}
                            className="p-2 text-center border-r border-zinc-900 cursor-pointer hover:bg-white/5 transition-colors"
                          >
                            {present ? (
                              <Check className="w-4 h-4 text-emerald-500 mx-auto stroke-[3]" />
                            ) : (
                              <span className="text-zinc-800 font-bold group-hover/row:text-zinc-700">-</span>
                            )}
                          </td>
                        );
                      })}

                      <td className="p-4 text-sm font-black font-mono text-indigo-400 text-center sticky right-0 bg-zinc-900 z-10 border-l border-zinc-900 group-hover/row:bg-zinc-850">
                        {row.presentCount}
                      </td>
                    </tr>
                  ))}

                  {reportData.rows.length === 0 && (
                    <tr>
                      <td colSpan={reportData.dates.length + 2} className="p-12 text-center text-zinc-550 italic uppercase font-black text-[10px] tracking-widest">
                        No checked cohort data found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 flex justify-end">
              <button 
                onClick={handleExportMonthlyReportCSV}
                className="px-6 py-3 bg-zinc-950 text-indigo-400 border border-zinc-800 hover:text-white hover:border-indigo-500 transition-colors rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg"
              >
                <FileSpreadsheet className="w-4.5 h-4.5" />
                Export Ledger CSV
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COACH PAYROLL AND DETAILS MODAL */}
      {isCoachOpen && (
        <div 
          className="fixed inset-0 z-[1200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsCoachOpen(false)}
        >
          <div 
            className="bg-zinc-900 border border-zinc-850 w-full max-w-lg h-[85vh] rounded-[2.5rem] p-6 flex flex-col shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6 shrink-0 border-b border-zinc-800 pb-3 font-bold uppercase">
              <h2 className="text-xl flex items-center gap-2 text-white uppercase font-display font-black">
                <Briefcase className="w-5 h-5 text-blue-500" />
                {t("coachTool")}
              </h2>
              <button 
                onClick={() => setIsCoachOpen(false)} 
                className="text-zinc-500 hover:text-white transition-colors p-1"
              >
                <XCircle className="w-6 h-6 animate-pulse" />
              </button>
            </div>

            {/* Coaches Tab Selector */}
            <div className="flex bg-zinc-950 p-1 rounded-2xl mb-6 border border-zinc-850 shrink-0 shadow-inner">
              {[
                { key: "list", label: t("coach", "list") },
                { key: "finance", label: t("coach", "finance") }
              ].map((v) => (
                <button 
                  key={v.key} 
                  onClick={() => setCoachView(v.key as any)}
                  className={`flex-1 py-3 text-xs font-black uppercase tracking-wider rounded-xl transition-all ${
                    coachView === v.key ? "bg-blue-600 text-white shadow-lg" : "text-zinc-500"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            {/* Scrolling View Contents */}
            <div className="flex-1 overflow-y-auto pr-1 no-scrollbar space-y-4">
              
              {/* LEDGER AND PAYOUT TAB */}
              {coachView === "finance" && (
                <>
                  <div className="bg-zinc-950 p-4 rounded-3xl border border-zinc-850 flex justify-between items-center mb-1 sticky top-0 z-10 backdrop-blur-lg shadow-lg">
                    <input 
                      type="month" 
                      className="bg-zinc-905 border border-zinc-800 text-white px-3.5 py-1.5 rounded-xl text-xs font-black font-mono outline-none cursor-pointer"
                      value={financeMonth}
                      onChange={(e) => setFinanceMonth(e.target.value)}
                    />
                    <div className="text-right leading-none font-black uppercase tracking-tighter">
                      <p className="text-[9px] text-zinc-500 tracking-wider font-extrabold pb-1.5">
                        {t("coachTotalPayout")}
                      </p>
                      <p className="text-2xl text-emerald-400 font-black font-mono">
                        RM {payrollData.aggregatePayroll}
                      </p>
                    </div>
                  </div>

                  {payrollData.list.map((c) => (
                    <div 
                      key={c.id}
                      className="bg-zinc-950/60 p-5 rounded-3xl border border-zinc-850/60 flex flex-col gap-4 shadow-lg shadow-black/20"
                    >
                      <div className="flex justify-between items-center select-none leading-none">
                        <div className="flex-1 uppercase font-black tracking-wider leading-none">
                          <div className="flex items-center gap-2 leading-none font-display">
                            <span className="text-base text-white">{c.name}</span>
                            <button 
                              onClick={() => setExpandedCoachId(expandedCoachId === c.id ? null : c.id)}
                              className="text-[8px] font-black text-indigo-400 bg-indigo-950/40 border border-indigo-900/30 px-2.5 py-1 rounded-full active:scale-95 transition-transform"
                            >
                              {t("coachDetails")}
                            </button>
                          </div>
                          <p className="text-[10px] text-zinc-500 font-extrabold uppercase mt-2.5 leading-none">
                            {t("coach", "sessions")}: {c.sessionsCount} session x RM{c.rate}
                          </p>
                        </div>

                        <div className="text-right font-black uppercase tracking-wider leading-none flex flex-col items-end">
                          <p className="text-lg text-white font-mono leading-none mb-2.5">
                            RM {c.totalAmount}
                          </p>
                          <div className="flex items-center justify-end gap-1.5">
                            <button 
                              onClick={() => handleSendCoachPayrollWhatsAppreminder(c)}
                              className="w-8 h-6.5 rounded-lg bg-[#25D366]/20 text-[#25D366] flex items-center justify-center active:scale-90 transition-transform border border-[#25D366]/20 hover:bg-[#25D366] hover:text-white"
                              title="Send payroll Payslip to WhatsApp contact"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </button>
                            
                            <button 
                              onClick={() => handleToggleCoachPaidStatus(c.id)}
                              className={`text-[8px] tracking-widest font-black px-3 py-1 rounded-full border transition-all ${
                                c.isPaid 
                                  ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30 shadow-md' 
                                  : 'bg-zinc-900 border-zinc-800 text-zinc-600'
                              }`}
                            >
                              {c.isPaid ? t("common", "paid") : t("common", "unpaid")}
                            </button>
                          </div>
                        </div>
                      </div>

                      {expandedCoachId === c.id && (
                        <div className="bg-black/30 p-4.5 rounded-2xl border border-zinc-850/60 divide-y divide-zinc-900 max-h-56 overflow-y-auto no-scrollbar animate-fade-in shadow-inner">
                          {c.detailsList && c.detailsList.length > 0 ? (
                            c.detailsList.map((d, i) => (
                              <div key={i} className="flex justify-between items-center text-[11px] py-2.5 first:pt-0 last:pb-0 uppercase font-black">
                                <div className="flex flex-col tracking-wider leading-[1.25]">
                                  <span className="text-zinc-200 font-mono">{d.date}</span>
                                  <span className="text-blue-400 text-[10px] uppercase font-bold mt-1 tracking-tight">{d.school || "Branch Session"}</span>
                                </div>
                                <button 
                                  onClick={() => handleDeleteCoachIndividualAttendanceLog(c.id, d.date, d.school || "")}
                                  className="w-7 h-7 rounded-lg bg-rose-950/20 border border-rose-950/40 text-rose-500 hover:bg-rose-955 flex items-center justify-center active:scale-90 transition-colors"
                                  title="Delete check-in from ledger database"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))
                          ) : (
                            <p className="text-center text-zinc-650 text-[10px] font-black uppercase py-4">
                              {t("noData")}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </>
              )}

              {/* PROFILE LIST TAB */}
              {coachView === "list" && (
                <div className="space-y-4">
                  {/* Register New Coach Card */}
                  <div className="bg-zinc-950 p-5 rounded-[2rem] border border-zinc-850 mb-4 shadow-xl">
                    <div className="grid grid-cols-2 gap-3.5 mb-3">
                      <input 
                        className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white focus:border-blue-500 outline-none uppercase font-bold"
                        placeholder={t("common", "name")}
                        value={coachForm.name}
                        onChange={(e) => setCoachForm({ ...coachForm, name: e.target.value })}
                      />
                      <input 
                        className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-xs text-white font-mono focus:border-blue-500 outline-none uppercase"
                        placeholder={t("common", "phone")}
                        value={coachForm.phone}
                        onChange={(e) => setCoachForm({ ...coachForm, phone: e.target.value })}
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 mb-5">
                      <select 
                        className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-3 text-[10px] text-white focus:border-blue-500 outline-none uppercase font-bold"
                        value={coachForm.role}
                        onChange={(e) => setCoachForm({ ...coachForm, role: e.target.value })}
                      >
                        {COACH_ROLES.map((r) => <option key={r} value={r} className="text-black">{r}</option>)}
                      </select>
                      
                      <select 
                        className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-3 text-[10px] text-white focus:border-blue-500 outline-none uppercase font-bold"
                        value={coachForm.rank}
                        onChange={(e) => setCoachForm({ ...coachForm, rank: e.target.value })}
                      >
                        {COACH_RANKS.map((r) => <option key={r} value={r} className="text-black">{r}</option>)}
                      </select>

                      <div className="relative">
                        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-550 text-[10px] font-black uppercase tracking-tight">RM</span>
                        <input 
                          type="number" 
                          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-8 pr-2.5 py-3 text-xs text-white font-mono font-black placeholder-zinc-700 outline-none focus:border-blue-500"
                          placeholder="Rate"
                          value={coachForm.rate || ""}
                          onChange={(e) => setCoachForm({ ...coachForm, rate: Math.max(0, parseInt(e.target.value) || 0) })}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {editingCoach && (
                        <button 
                          onClick={handleCancelCoachEdit}
                          className="flex-1 py-3.5 bg-zinc-900 border border-zinc-800 hover:bg-zinc-805 text-zinc-400 font-bold text-xs uppercase tracking-widest rounded-2xl"
                        >
                          {t("common", "cancel")}
                        </button>
                      )}
                      <button 
                        onClick={handleSaveCoach}
                        className="flex-[2] py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg active:scale-95 transition-transform"
                      >
                        {editingCoach ? t("common", "save") : t("coach", "register")}
                      </button>
                    </div>
                  </div>

                  {safeCoaches.map((c) => (
                    <div 
                      key={c.id}
                      className="bg-zinc-950 p-4.5 rounded-[1.75rem] border border-zinc-850/80 flex justify-between items-center shadow-md leading-none group"
                    >
                      <div className="leading-none select-all">
                        <p className="font-bold font-display text-white text-base tracking-wider uppercase mb-1.5 flex items-center gap-2">
                          {c.name}
                          <span className={`text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${
                            c.rank === "Director" ? "bg-fuchsia-950/40 text-fuchsia-400 border-fuchsia-500/20" :
                            c.rank === "Senior" ? "bg-amber-950/40 text-amber-500 border-amber-500/20" : "bg-zinc-900 border-zinc-800 text-zinc-500"
                          }`}>
                            {c.rank || "Junior"}
                          </span>
                        </p>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase">
                          {c.role} • RM{c.rate || 100} / {t("common", "sessionUnit")}
                        </p>
                      </div>

                      <div className="flex gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleEditCoachTrigger(c)}
                          className="w-8.5 h-8.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-850 rounded-xl flex items-center justify-center active:scale-90 transition-transform"
                          title="Edit details"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        
                        <button 
                          onClick={() => handleDeleteCoach(c.id)}
                          className="w-8.5 h-8.5 bg-rose-950/20 border border-rose-950/40 text-rose-500 hover:text-rose-400 flex items-center justify-center active:scale-90 transition-transform"
                          title="Delete profile"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ATHLETE ENTRY AND PROFILE EDITING PANEL (FORM MODAL) */}
      {isFormOpen && (
        <div 
          className="fixed inset-0 z-[1200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setIsFormOpen(false)}
        >
          <div 
            className="bg-zinc-900 border border-zinc-850 w-full max-w-lg rounded-[2.5rem] p-6 overflow-y-auto max-h-[90vh] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6 border-b border-zinc-800 pb-3 font-bold uppercase text-white leading-none">
              <h2 className="text-xl tracking-wider font-display font-black flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-500" />
                {t("player", "title") || "Trainee Profile Card"}
              </h2>
              <button 
                onClick={() => setIsFormOpen(false)} 
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-5">
              {/* Profile layout and input fields */}
              <div className="flex flex-col md:flex-row items-center gap-6">
                
                {/* Image trigger */}
                <div 
                  className="w-28 h-28 bg-zinc-950 hover:bg-zinc-900/60 transition-colors rounded-3xl border border-zinc-805 cursor-pointer shadow-xl flex flex-col items-center justify-center overflow-hidden shrink-0 relative group"
                  onClick={() => document.getElementById("profile-selector")?.click()}
                  title="Crop player avatar (400x400)"
                >
                  {formData.image ? (
                    <img src={formData.image} alt="Trainee Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-6 h-6 text-zinc-650" />
                  )}
                  <div className="absolute inset-x-0 bottom-0 py-1 bg-black/70 text-[8px] font-black uppercase text-center tracking-wider text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Replace
                  </div>
                  <input 
                    type="file" 
                    id="profile-selector" 
                    className="hidden" 
                    accept="image/*" 
                    onChange={(e) => handleFileSelectorChange(e, false)}
                  />
                </div>

                {/* Primary stats parameters */}
                <div className="flex-1 w-full space-y-3.5">
                  <div className="bg-zinc-955 p-1 rounded-2xl border border-zinc-800">
                    <input 
                      className="w-full bg-transparent text-sm font-black text-white px-3.5 py-2 placeholder-zinc-700 outline-none uppercase tracking-wider" 
                      placeholder={t("common", "name")} 
                      value={formData.name} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                      <label className="text-[8px] text-zinc-500 block mb-0.5 uppercase font-bold">{t("common", "parent")}</label>
                      <input 
                        className="bg-transparent text-white text-[11px] font-bold outline-none uppercase w-full" 
                        value={formData.parentName}
                        onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                        placeholder="Name"
                      />
                    </div>
                    <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                      <label className="text-[8px] text-zinc-500 block mb-0.5 uppercase font-bold">{t("common", "phone")}</label>
                      <input 
                        className="bg-transparent text-white text-[11px] font-bold font-mono outline-none uppercase w-full" 
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+601..."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                      <label className="text-[8px] text-zinc-500 block mb-0.5 uppercase font-bold">{t("common", "email")}</label>
                      <input 
                        className="bg-transparent text-white text-[11px] font-semibold outline-none w-full" 
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@address.com"
                      />
                    </div>
                    <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                      <label className="text-[8px] text-zinc-500 block mb-0.5 uppercase font-bold">{t("common", "tin")}</label>
                      <input 
                        className="bg-transparent text-white text-[11px] font-mono outline-none uppercase w-full" 
                        value={formData.tin}
                        onChange={(e) => setFormData({ ...formData, tin: e.target.value })}
                        placeholder="TIN-..."
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Training logs info selection parameters */}
              <div className="grid grid-cols-3 gap-2 py-1.5 border-t border-b border-zinc-900">
                <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                  <label className="text-[8px] text-zinc-550 block mb-1 uppercase font-black">{t("common", "school")}</label>
                  <select 
                    className="bg-transparent text-white text-[11px] font-black uppercase outline-none cursor-pointer w-full"
                    value={formData.team}
                    onChange={(e) => setFormData({ ...formData, team: e.target.value })}
                  >
                    {safeTeams.map((s) => <option key={s} value={s} className="text-black">{s}</option>)}
                  </select>
                </div>

                <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                  <label className="text-[8px] text-zinc-550 block mb-1 uppercase font-black">Main Position</label>
                  <select 
                    className="bg-transparent text-white text-[10px] font-black uppercase outline-none cursor-pointer w-full"
                    value={formData.primaryPosition}
                    onChange={(e) => setFormData({ ...formData, primaryPosition: e.target.value })}
                  >
                    {POSITIONS.map((p) => <option key={p} value={p} className="text-black">{p}</option>)}
                  </select>
                </div>

                <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                  <label className="text-[8px] text-zinc-550 block mb-1 uppercase font-black">Secondary Position</label>
                  <select 
                    className="bg-transparent text-white text-[10px] font-black uppercase outline-none cursor-pointer w-full"
                    value={formData.secondaryPosition}
                    onChange={(e) => setFormData({ ...formData, secondaryPosition: e.target.value })}
                  >
                    <option value="无" className="text-black">{t("common", "secPos")}</option>
                    {POSITIONS.map((p) => <option key={p} value={p} className="text-black">{p}</option>)}
                  </select>
                </div>
              </div>

              {/* Physical details and parameters */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                  <label className="text-[8px] text-zinc-500 block mb-0.5 uppercase font-bold">{t("common", "height")}</label>
                  <input 
                    className="bg-transparent text-white text-[11px] font-black outline-none w-full" 
                    value={formData.height || ""}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    placeholder="150"
                  />
                </div>
                
                <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                  <label className="text-[8px] text-zinc-500 block mb-0.5 uppercase font-bold">{t("common", "weight")}</label>
                  <input 
                    className="bg-transparent text-white text-[11px] font-black outline-none w-full" 
                    value={formData.weight || ""}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    placeholder="40"
                  />
                </div>

                <div className="bg-zinc-955 px-3 py-1.5 rounded-xl border border-zinc-800">
                  <label className="text-[8px] text-zinc-500 block mb-1 uppercase font-bold">{t("common", "category")}</label>
                  <select
                    className="bg-transparent text-white text-[11px] font-black outline-none cursor-pointer w-full uppercase"
                    value={formData.category} // fallback
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {CATEGORIES.map((c) => <option key={c} value={c} className="text-black">{c}</option>)}
                  </select>
                </div>
              </div>

              {/* RADAR STATS CONTROLLERS (HEX RADARS) */}
              <div className="space-y-3.5 pt-2 border-t border-zinc-900 bg-zinc-950/20 p-4 rounded-3xl border border-zinc-850">
                <span className="text-[10px] text-zinc-550 font-black uppercase tracking-widest block mb-1 select-none">
                  Athlete Technical Radars (0-99)
                </span>
                
                <div className="grid grid-cols-2 gap-3.5 uppercase font-black text-[9px] tracking-widest leading-none">
                  {Object.keys(formData.stats || {}).map((s) => (
                    <div key={s} className="bg-zinc-900/60 p-3 rounded-2xl border border-zinc-850/60">
                      <div className="flex justify-between items-center mb-2.5">
                        <span className="text-zinc-500">{t("stats", s)}</span>
                        <span className="text-indigo-400 bg-indigo-950 border border-indigo-900/10 font-mono font-black py-0.5 px-2 rounded-lg text-xs leading-none">
                          {formData.stats[s as keyof typeof formData.stats] || 50}
                        </span>
                      </div>
                      <input 
                        type="range"
                        min="1"
                        max="99"
                        value={formData.stats[s as keyof typeof formData.stats] || 50}
                        onChange={(e) => setFormData({
                          ...formData,
                          stats: {
                            ...formData.stats,
                            [s]: parseInt(e.target.value) || 50
                          }
                        })}
                        className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* COACH DIAGNOSTIC FEEDBACK REPORT (INTEGRATING server-side real-time GEMINI API) */}
              <div className="bg-zinc-950/60 border border-zinc-850/60 p-4.5 rounded-[1.75rem] shadow-inner space-y-3 relative">
                <div className="flex justify-between items-center bg-zinc-900/40 p-2 border border-zinc-850 rounded-2xl">
                  <button 
                    onClick={handleGenerateAIEvaluation}
                    disabled={isAiLoading}
                    className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-indigo-400 hover:text-white"
                  >
                    <Sparkles className={`w-3.5 h-3.5 text-indigo-500 ${isAiLoading ? 'animate-spin' : 'animate-pulse'}`} />
                    {isAiLoading ? "Processing Real-Time Gemini..." : "Trigger AI Coach Diagnostic"}
                  </button>
                  <span className="text-[8px] text-zinc-650 font-black uppercase font-mono tracking-widest">
                    Gemini 3.5 Assistant
                  </span>
                </div>

                <div className="relative">
                  <textarea 
                    className="w-full bg-black border border-zinc-850 focus:border-indigo-500 text-zinc-300 rounded-2xl p-4 text-[11px] font-semibold tracking-wide leading-relaxed h-32 outline-none resize-none"
                    placeholder="Click trigger tool above to run real-time GenAI coaches evaluation summaries, or write manual reports here directly..."
                    value={formData.coachComment || ""}
                    onChange={(e) => setFormData({ ...formData, coachComment: e.target.value })}
                  />
                </div>
              </div>

              {/* ATTENDANCE CALENDAR STATS INSIDE PROFILE MODAL */}
              <div className="bg-zinc-950/80 p-4 rounded-3xl border border-zinc-850 space-y-3 shadow-inner">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-zinc-500 tracking-wider">
                    {t("common", "attendanceRate")}
                  </span>
                  <span className="text-emerald-400 bg-emerald-950/30 border border-emerald-900/10 px-3 py-1 rounded-xl font-mono text-center text-xs font-black">
                    {Math.round((formData.attendedSessions / (formData.totalSessions || 52)) * 100)}%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pb-3 border-b border-zinc-900">
                  <div>
                    <label className="text-[8px] text-zinc-550 block mb-1 uppercase font-black">{t("common", "attendedCount")}</label>
                    <input 
                      type="number" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-emerald-500 font-mono font-black"
                      value={formData.attendedSessions}
                      onChange={(e) => setFormData({ ...formData, attendedSessions: Math.max(0, parseInt(e.target.value) || 0) })}
                    />
                  </div>
                  <div>
                    <label className="text-[8px] text-zinc-550 block mb-1 uppercase font-black">{t("common", "totalCycle")}</label>
                    <input 
                      type="number" 
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-emerald-500 font-mono font-black"
                      value={formData.totalSessions}
                      onChange={(e) => setFormData({ ...formData, totalSessions: Math.max(1, parseInt(e.target.value) || 52) })}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center select-none pt-1">
                    <span className="text-[10px] text-zinc-400 font-black uppercase tracking-wider">
                      Add Calendar record
                    </span>
                    <div className="flex gap-1.5">
                      <input 
                        type="date" 
                        value={historyDateInput} 
                        onChange={(e) => setHistoryDateInput(e.target.value)}
                        className="bg-black/50 border border-zinc-800 text-white rounded-lg text-[10px] px-2 py-1 outline-none font-mono focus:border-emerald-500"
                      />
                      <button 
                        onClick={handleAddCalendarDateRecord}
                        className="p-1 px-3 bg-emerald-700 hover:bg-emerald-600 rounded-lg text-white font-bold text-[10px] transition-all"
                      >
                        Add Log
                      </button>
                    </div>
                  </div>

                  <div className="max-h-56 overflow-y-auto no-scrollbar space-y-4 pr-1">
                    {formData.attendanceHistory && formData.attendanceHistory.length > 0 ? (
                      formData.attendanceHistory.map((h, index) => (
                        <div key={index} className="flex justify-between items-center text-[11px] py-1 shadow-inner rounded px-2 bg-zinc-900/40 border border-zinc-900">
                          <span className="text-zinc-300 font-mono font-bold leading-none">{h.date}</span>
                          <button 
                            onClick={() => handleDeleteCalendarDateRecord(h.date)}
                            className="bg-rose-950/20 text-rose-500 hover:bg-rose-955 p-1 px-2.5 rounded-lg active:scale-95 transition-colors text-[9px] font-black uppercase tracking-widest"
                          >
                            Delete
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-[10px] text-zinc-650 italic py-6 select-none uppercase font-black tracking-widest">
                        {t("noData")}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <button 
                onClick={handleSaveTrainee}
                className="w-full py-4 bg-white hover:bg-zinc-150 text-black font-black text-sm uppercase tracking-widest rounded-[2rem] shadow-xl hover:shadow-zinc-800/10 active:scale-[0.98] transition-transform select-none leading-none mt-2"
              >
                {t("common", "save")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CLOUD OPTIONS CONFIGURATION CONTROL MODAL */}
      {isCloudModalOpen && (
        <CloudConfigModal
          cloudConfig={cloudConfig}
          setCloudConfig={setCloudConfig}
          isCloudConnected={isCloudConnected}
          cloudStatus={cloudStatus}
          onConnectCloud={handleConnectCloud}
          onDisconnectCloud={handleDisconnectCloud}
          onManualPull={handleManualPull}
          onManualPush={handleManualPush}
          onCreateCloudBin={handleCreateCloudBin}
          imgConfig={imgConfig}
          setImgConfig={setImgConfig}
          isImgCloudReady={isImgCloudReady}
          onSaveImgConfig={handleSaveImgConfig}
          onTestCloudinary={handleTestCloudinary}
          onClose={() => setIsCloudModalOpen(false)}
          t={t}
        />
      )}

      {/* DETAILED ATTENDANCE CALENDAR MATRIX MODAL */}
      {isAttendanceOpen && (
        <AttendanceManagerModal
          trainees={safeTrainees}
          coaches={safeCoaches}
          teams={safeTeams}
          selectedTeam={selectedTeam}
          attendanceDate={attendanceDate}
          setAttendanceDate={setAttendanceDate}
          attendanceList={attendanceList}
          setAttendanceList={setAttendanceList}
          coachAttendanceList={coachAttendanceList}
          setCoachAttendanceList={setCoachAttendanceList}
          onSubmit={handleSaveAttendanceCheck}
          onOpenReport={() => setIsMonthlyReportOpen(true)}
          onClose={() => setIsAttendanceOpen(false)}
          t={t}
        />
      )}

      {/* TUITION MANAGEMENT FINANCE STATS PANEL */}
      {isFinanceOpen && (
        <FinanceManagerModal
          trainees={safeTrainees}
          financeMonth={financeMonth}
          setFinanceMonth={setFinanceMonth}
          monthlyFee={monthlyFee}
          setMonthlyFee={setMonthlyFee}
          onToggleFeeStatus={handleToggleFeeStatus}
          onToggleAllFeeStatus={handleToggleAllFeeStatus}
          onSendReminder={handleSendReminder}
          onClose={() => setIsFinanceOpen(false)}
          t={t}
        />
      )}

      {/* SCHOOL SCHOOL SETTINGS PANELS */}
      {isSchoolManagerOpen && (
        <SchoolManagerModal
          teams={safeTeams}
          onAddTeam={handleAddTeamTrigger}
          onRenameTeam={handleRenameTeamTrigger}
          onDeleteTeam={handleDeleteTeamTrigger}
          onClose={() => setIsSchoolManagerOpen(false)}
          t={t}
        />
      )}

      {/* RAW BACKUPS UTILITY LOGS SYSTEM */}
      {isBackupToolsOpen && (
        <BackupToolsModal
          trainees={safeTrainees}
          coaches={safeCoaches}
          teams={safeTeams}
          leagueName={leagueName}
          appLogo={appLogo}
          onRestore={handleRestoreDatabase}
          onClose={() => setIsBackupToolsOpen(false)}
          t={t}
        />
      )}

      {/* LIGHTWEIGHT IMAGE MODAL CROP TOOL */}
      {isCropperOpen && (
        <CropperModal
          src={cropperSrc}
          onConfirm={handleCropResult}
          onCancel={() => setIsCropperOpen(false)}
          circular={isLogoCrop}
          title={isLogoCrop ? "Crop Branch Symbol (400x400)" : "Crop Trainee Avatar (400x400)"}
        />
      )}

      {/* Backups database buttons under player deck (ONLY ADMIN) */}
      {userRole === "admin" && (
        <footer className="mt-12 flex justify-center pb-4 select-none shrink-0 border-t border-zinc-950 pt-8">
          <button 
            onClick={() => setIsBackupToolsOpen(true)}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-550 hover:text-white transition-colors bg-zinc-950/60 border border-zinc-900 px-4 py-2 rounded-xl"
          >
            <Database className="w-3.5 h-3.5" />
            Launch Database Backup Utilities
          </button>
        </footer>
      )}

    </div>
  );
}
