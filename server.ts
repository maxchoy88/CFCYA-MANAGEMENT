import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

// Server-side evaluation generation using the Google GenAI SDK (Gemini)
app.post("/api/generate-evaluation", async (req, res) => {
  try {
    const { name, stats, primaryPosition, secondaryPosition, team, height, weight, category } = req.body;
    
    // Safety checks
    if (!name || !stats) {
      return res.status(400).json({ error: "Name and stats are required to generate evaluation" });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Use graceful fallback if API Key is not configured
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.includes("Placeholder") || apiKey.trim() === "") {
      const statsObj = stats as Record<string, number>;
      const avg = Object.values(statsObj).reduce((a: number, b: number) => a + Number(b), 0) / (Object.keys(statsObj).length || 1);
      let grade = "C级";
      if (avg >= 90) grade = "S级";
      else if (avg >= 80) grade = "A级";
      else if (avg >= 70) grade = "B级";

      const comment = `【CFC 智评系统评估报告】\n\n⭐ 综合水平: ${grade} (${Math.round(avg)}分)\n🔥 定位: ${primaryPosition}${secondaryPosition && secondaryPosition !== '无' ? ' / ' + secondaryPosition : ''}\n\n💬 评语：\n"${name.toUpperCase()} 展现出令人注目的潜力！他在训练中专注认真，传跑路线合理，核心技术展现了良好根基。建议接下来增加对抗强度与球感细节练习，持续自我突破。加油，未来可期！"`;
      return res.json({ comment });
    }

    // Initialize real Google GenAI SDK
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const prompt = `你是一名专业且极其睿智的青少年足球教练培训主管。请用中文评估以下青少年球员：
球员信息：
- 姓名: ${name.toUpperCase()}
- 组别: ${category || "常规培训组"}
- 队名/学校: ${team}
- 身高: ${height ? height + 'cm' : '常规'}
- 体重: ${weight ? weight + 'kg' : '常规'}
- 首发位置: ${primaryPosition}
- 备用位置: ${secondaryPosition || "无"}

六维战能表现 (评分区间 0-99)：
- 速度 (Pace): ${stats.pace}
- 射门 (Shooting): ${stats.shooting}
- 传球 (Passing): ${stats.passing}
- 盘带 (Dribbling): ${stats.dribbling}
- 防守 (Defending): ${stats.defending}
- 身体对抗/体能 (Physical): ${stats.physical}

请生成一份富于指导力和温度感的专业教练简明评估（3到4句话）。
要求：
1. 先大字标出一项综合战术评级 (例如：【S级高质中枢】或【A级边路狂飙】等)。
2. 指明其在比赛中基于当前数值最抢眼的1项特质。
3. 针对其低于平均分或需要强化的维度，给出一个实用的足球针对性训练小技巧。
4. 语言热情洋溢，切中要害，字字铿锵，让孩子与家长倍感鼓舞。`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    const generatedText = response.text || "生成的评估为空，请稍后重试。";
    res.json({ comment: generatedText });

  } catch (error: any) {
    console.error("Gemini Generation API Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate evaluation" });
  }
});

async function start() {
  if (process.env.NODE_ENV !== "production") {
    // Vite Dev Server middleware inside Express
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static mapping
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[CFC YA Fullstack] Server listening on http://localhost:${PORT}`);
  });
}

start();
