import { env } from "@/lib/env";
import { handleCallback } from "@vercel/queue";
import { Resend } from "resend";

export const POST = handleCallback(async (data, metadata) => {
  if (!env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY chưa cấu hình.");
  }
  const resend = new Resend(env.RESEND_API_KEY);
  try {
    const { subject, message } = data as {
      subject: string;
      message: string;
      from: string;
      to: string;
    };
    await resend.emails.send({
      from: env.EMAIL,
      to: env.EMAIL,
      subject: subject || "Liên hệ từ website",
      text: message || "Nội dung trống",
    });
    console.log("Email sent:", metadata.messageId);
  } catch (error: unknown) {
    console.error("Lỗi khi gửi mail từ Queue:", error);
    throw error;
  }
});
