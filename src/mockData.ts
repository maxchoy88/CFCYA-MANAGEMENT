import { Player, Coach } from "./types";

export const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1552667466-07770ae110d0?w=400&h=400&fit=crop";

export const INITIAL_TEAMS = [
  "DAMANSARA",
  "SAN YUK",
  "KHEOW BIN",
  "DESAJAYA",
  "ELMINA",
  "南洋公学",
  "光辉中学",
  "风暴竞技",
  "银河实验",
  "泰坦中学"
];

export const CATEGORIES = ["U8", "U10", "U12", "A12"];

export const POSITIONS = [
  "前锋 (FW)",
  "左边锋 (LW)",
  "右边锋 (RW)",
  "前腰 (CAM)",
  "中场 (CM)",
  "后腰 (CDM)",
  "后卫 (DF)",
  "门将 (GK)"
];

export const COACH_RANKS = ["Director", "Senior", "Junior", "Trainee"];
export const COACH_ROLES = ["Head Coach", "Assistant", "GK Coach", "Admin"];

export const BANK_INFO = {
  bankName: "OCBC BANK",
  accNum: "7091258844",
  holder: "CFC YOUTH ACADEMY SB"
};

export const INITIAL_TRAINEES: Player[] = [
  {
    id: "1",
    name: "ARTHUR",
    category: "U12",
    primaryPosition: "前腰 (CAM)",
    secondaryPosition: "中场 (CM)",
    team: "DAMANSARA",
    parentName: "Uther Pendragon",
    phone: "0123456789",
    email: "uther@camelot.com",
    tin: "TIN-001",
    stats: { pace: 75, shooting: 82, passing: 95, dribbling: 85, defending: 60, physical: 70 },
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=400&fit=crop",
    attendance: 85,
    attendedSessions: 44,
    totalSessions: 52,
    attendanceHistory: [
      { date: "2026-06-22", status: "present" },
      { date: "2026-06-15", status: "present" },
      { date: "2026-06-08", status: "present" }
    ],
    feeHistory: {
      "2026-06": true,
      "2026-05": true
    },
    height: "155",
    weight: "45",
    coachComment: "【CFC 智评系统评估报告】\n\n⭐ 综合水平: A级 (78分)\n🔥 定位: 前腰 (CAM)\n\n💬 评语：\n\"ARTHUR是一位极其有才华的中场调度者！他在传球（95）和战术视野上展现出了超越年龄的大师级风范。下一步建议多尝试高强度下的非惯用脚直塞训练。\""
  },
  {
    id: "2",
    name: "MARCUS",
    category: "U10",
    primaryPosition: "前锋 (FW)",
    secondaryPosition: "右边锋 (RW)",
    team: "ELMINA",
    parentName: "Lucius Aurelius",
    phone: "0112345678",
    email: "lucius@rome.com",
    tin: "TIN-002",
    stats: { pace: 91, shooting: 88, passing: 70, dribbling: 82, defending: 40, physical: 65 },
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=400&h=400&fit=crop",
    attendance: 92,
    attendedSessions: 48,
    totalSessions: 52,
    attendanceHistory: [
      { date: "2026-06-22", status: "present" },
      { date: "2026-06-15", status: "present" }
    ],
    feeHistory: {
      "2026-06": false
    },
    height: "142",
    weight: "36",
    coachComment: "【CFC 智评系统评估报告】\n\n⭐ 综合水平: S级 (81分)\n🔥 定位: 前锋 (FW)\n\n💬 评语：\n\"MARCUS具备卓越的速度（91）潜能。临门一脚精准度（88）极高，是门前的冷酷杀手。建议多增加1对1过人后的节奏变化练习，以最大化其爆发力威胁。\""
  }
];

export const INITIAL_COACHES: Coach[] = [
  {
    id: "c1",
    name: "COACH MOURINHO",
    role: "Head Coach",
    rank: "Director",
    rate: 200,
    phone: "60123456789",
    attendanceHistory: [
      { date: "2026-06-22", status: "present", school: "DAMANSARA" },
      { date: "2026-06-15", status: "present", school: "DAMANSARA" }
    ],
    paymentHistory: {
      "2026-06": { status: "unpaid" }
    }
  },
  {
    id: "c2",
    name: "COACH PEP",
    role: "Assistant",
    rank: "Senior",
    rate: 150,
    phone: "60198765432",
    attendanceHistory: [
      { date: "2026-06-22", status: "present", school: "ELMINA" },
      { date: "2026-06-15", status: "present", school: "ELMINA" }
    ],
    paymentHistory: {
      "2026-06": { status: "paid" }
    }
  }
];
