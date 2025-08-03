import express from "express";
import dotenv from "dotenv";
import { connectdb } from "./db/ConnectDb";

// تحميل متغيرات البيئة بأولوية عالية
dotenv.config();

// إنشاء التطبيق
const app = express();

// قراءة البورت مع تأكيد النوع
const port = Number(process.env.PORT) || 5555;

// دالة بدء التشغيل
const startServer = async () => {
  try {
    await connectdb(); 

    app.listen(port, () => {
      console.log(`🚀 Server is running on http://localhost:${port}`);
    });

  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
};

// تشغيل السيرفر
startServer();
