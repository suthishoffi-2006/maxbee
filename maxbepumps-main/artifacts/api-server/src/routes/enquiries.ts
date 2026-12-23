import { Router, type IRouter, type Request, type Response } from "express";
import { logger } from "../lib/logger";

const router: IRouter = Router();
const maxbeeRecipient = "maxbeepumps@gmail.com";
const rateWindowMs = 15 * 60 * 1000;
const maxRequestsPerWindow = 5;
const requestsByIp = new Map<string, { startedAt: number; count: number }>();

type EnquiryType = "Dealer" | "Customer";
type EnquiryBody = {
  fullName?: unknown;
  enquiryType?: unknown;
  businessName?: unknown;
  email?: unknown;
  mobileNumber?: unknown;
  productInterest?: unknown;
  details?: unknown;
  website?: unknown;
};

function isText(value: unknown): value is string {
  return typeof value === "string";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&#39;";
    }
  });
}

function allowRequest(request: Request, response: Response): boolean {
  const now = Date.now();
  for (const [ip, record] of requestsByIp) {
    if (now - record.startedAt >= rateWindowMs) requestsByIp.delete(ip);
  }

  const ip = request.ip || request.socket.remoteAddress || "unknown";
  const record = requestsByIp.get(ip);
  if (!record || now - record.startedAt >= rateWindowMs) {
    requestsByIp.set(ip, { startedAt: now, count: 1 });
    return true;
  }

  if (record.count >= maxRequestsPerWindow) {
    response.setHeader("Retry-After", String(Math.ceil((rateWindowMs - (now - record.startedAt)) / 1000)));
    response.status(429).json({ error: "Too many enquiries were submitted. Please try again later." });
    return false;
  }

  record.count += 1;
  return true;
}

router.post("/enquiries", async (request, response) => {
  if (!allowRequest(request, response)) return;

  const body: EnquiryBody =
    request.body && typeof request.body === "object" && !Array.isArray(request.body)
      ? request.body as EnquiryBody
      : {};

  if (isText(body.website) && body.website.trim()) {
    response.status(400).json({ error: "Submission could not be accepted." });
    return;
  }

  const fullName = isText(body.fullName) ? body.fullName.trim() : "";
  const enquiryType = body.enquiryType;
  const businessName = isText(body.businessName) ? body.businessName.trim() : "";
  const email = isText(body.email) ? body.email.trim() : "";
  const mobileNumber = isText(body.mobileNumber) ? body.mobileNumber.trim() : "";
  const mobileDigits = mobileNumber.replace(/\D/g, "");
  const productInterest = isText(body.productInterest) ? body.productInterest.trim() : "";
  const details = isText(body.details) ? body.details.trim() : "";

  if (
    fullName.length < 2 ||
    fullName.length > 100 ||
    (enquiryType !== "Dealer" && enquiryType !== "Customer") ||
    businessName.length > 160 ||
    (enquiryType === "Dealer" && businessName.length < 2) ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    (mobileNumber !== "" && (mobileDigits.length < 8 || mobileDigits.length > 15)) ||
    productInterest.length > 160 ||
    details.length < 5 ||
    details.length > 5000
  ) {
    response.status(400).json({ error: "Please check the required fields and try again." });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    response.status(503).json({
      error: "The enquiry email service is not configured yet. Please email maxbeepumps@gmail.com directly.",
    });
    return;
  }

  const submittedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "long",
  });
  const safeName = escapeHtml(fullName);
  const safeType = escapeHtml(enquiryType as EnquiryType);
  const safeBusinessName = escapeHtml(businessName || "—");
  const safeEmail = escapeHtml(email);
  const safeMobile = escapeHtml(mobileNumber || "—");
  const safeProduct = escapeHtml(productInterest || "—");
  const safeDetails = escapeHtml(details).replace(/\r?\n/g, "<br>");
  const html = `<!doctype html>
<html><body style="margin:0;background:#f7f7f3;font-family:Arial,sans-serif;color:#202124">
  <div style="max-width:640px;margin:32px auto;background:#fff;border:1px solid #e6e5dc;border-radius:12px;overflow:hidden">
    <div style="padding:22px 28px;background:#c51e2a;color:#fff">
      <div style="font-size:12px;letter-spacing:2px;font-weight:700">MAXBEE PUMPS</div>
      <h1 style="margin:10px 0 0;font-size:22px">New Product Enquiry</h1>
    </div>
    <div style="padding:24px 28px">
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <tr><th align="left" style="padding:10px 0;border-bottom:1px solid #ecece5">Name</th><td style="padding:10px 0;border-bottom:1px solid #ecece5">${safeName}</td></tr>
        <tr><th align="left" style="padding:10px 0;border-bottom:1px solid #ecece5">Customer Type</th><td style="padding:10px 0;border-bottom:1px solid #ecece5">${safeType}</td></tr>
        <tr><th align="left" style="padding:10px 0;border-bottom:1px solid #ecece5">Shop / Business</th><td style="padding:10px 0;border-bottom:1px solid #ecece5">${safeBusinessName}</td></tr>
        <tr><th align="left" style="padding:10px 0;border-bottom:1px solid #ecece5">Email</th><td style="padding:10px 0;border-bottom:1px solid #ecece5">${safeEmail}</td></tr>
        <tr><th align="left" style="padding:10px 0;border-bottom:1px solid #ecece5">Mobile Number</th><td style="padding:10px 0;border-bottom:1px solid #ecece5">${safeMobile}</td></tr>
        <tr><th align="left" style="padding:10px 0;border-bottom:1px solid #ecece5">Product Interest</th><td style="padding:10px 0;border-bottom:1px solid #ecece5">${safeProduct}</td></tr>
        <tr><th align="left" style="padding:10px 0">Submitted</th><td style="padding:10px 0">${escapeHtml(submittedAt)}</td></tr>
      </table>
      <h2 style="margin:24px 0 8px;font-size:16px">Enquiry message</h2>
      <p style="margin:0;padding:14px;background:#f7f7f3;border-radius:8px;line-height:1.6">${safeDetails}</p>
    </div>
  </div>
</body></html>`;
  const text = [
    "New Product Enquiry – MAXBEE Pumps",
    `Customer/Dealer Name: ${fullName}`,
    `Customer Type: ${enquiryType}`,
    `Shop / Business Name: ${businessName || "—"}`,
    `Email Address: ${email}`,
    `Mobile Number: ${mobileNumber || "—"}`,
    `Product Interest: ${productInterest || "—"}`,
    `Submission Date and Time: ${submittedAt}`,
    "",
    "Enquiry Message:",
    details,
  ].join("\n");

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [maxbeeRecipient],
        reply_to: email,
        subject: "New Product Enquiry – MAXBEE Pumps",
        html,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!providerResponse.ok) {
      logger.error({ statusCode: providerResponse.status }, "Resend rejected MAXBEE enquiry email");
      response.status(502).json({ error: "We could not deliver your enquiry email. Please try again later or email maxbeepumps@gmail.com." });
      return;
    }
  } catch (error) {
    logger.error({ err: error }, "Failed to contact Resend for MAXBEE enquiry email");
    response.status(502).json({ error: "We could not deliver your enquiry email. Please try again later or email maxbeepumps@gmail.com." });
    return;
  }

  response.status(200).json({ success: true });
});

export default router;
