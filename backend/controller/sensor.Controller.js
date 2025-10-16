// In-memory storage
let latestData = { mq4: 0, mq135: 0 };
const thresholds = { mq4: 70, mq135: 70 };
let lastAlertState = { mq4: false, mq135: false };
let lastAlertAt = 0;
const ALERT_COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes

// Track consecutive readings above threshold
let consecutiveReadingsAboveThreshold = 0;
const REQUIRED_CONSECUTIVE_READINGS = 5;

// Dashboard link configuration
const DASHBOARD_URL = process.env.DASHBOARD_URL || "http://localhost:5173/";
const DASHBOARD_CTA_LABEL = process.env.DASHBOARD_CTA_LABEL || "Open Dashboard";

import User from "../model/user.model.js";
import { sendMail } from "../utils/mailer.js";

// ESP POSTs sensor data
const updateSensorData = async (req, res) => {
  const { mq4, mq135 } = req.body || {};
  // Accept partial updates; keep last known values
  const hadMq4 = mq4 !== undefined;
  const hadMq135 = mq135 !== undefined;
  if (hadMq4 || hadMq135) {
    if (hadMq4) latestData.mq4 = mq4;
    if (hadMq135) latestData.mq135 = mq135;
    console.log("Incoming body:", req.body);
    console.log("Updated latestData:", latestData);
    try {
      const alerts = {
        mq4: latestData.mq4 > thresholds.mq4,
        mq135: latestData.mq135 > thresholds.mq135,
      };
      const now = Date.now();
      const cooldownPassed = now - lastAlertAt > ALERT_COOLDOWN_MS;
      console.log("Computed alerts:", alerts, "cooldownPassed:", cooldownPassed);

      // Check if any sensor is above threshold
      const anyAboveThreshold = alerts.mq4 || alerts.mq135;
      
      if (anyAboveThreshold) {
        consecutiveReadingsAboveThreshold += 1;
        console.log(`Consecutive readings above threshold: ${consecutiveReadingsAboveThreshold}`);
      } else {
        // Reset counter if reading is below threshold
        consecutiveReadingsAboveThreshold = 0;
        console.log("Reading below threshold, resetting consecutive counter");
      }

      // Send email when we have 5 consecutive readings above threshold and cooldown has passed
      if (consecutiveReadingsAboveThreshold >= REQUIRED_CONSECUTIVE_READINGS && cooldownPassed) {
        lastAlertAt = now;
        consecutiveReadingsAboveThreshold = 0; // Reset after sending email
        console.log("Triggering email after 5 consecutive readings above threshold");
        
        const exceeded = Object.entries(alerts)
          .filter(([k, v]) => v)
          .map(([k]) => k.toUpperCase())
          .join(" & ");

        const subject = `Alert: ${exceeded} threshold exceeded for 5 consecutive readings`;
        const advisory =
          "Potential hazardous gas concentration detected. Ensure adequate ventilation, evacuate enclosed spaces if necessary, and inspect sensors and sources. If readings persist above threshold, contact maintenance and follow safety protocols.";
        const timestamp = new Date().toLocaleString();
        const html = `
          <div style="background-color:#0b0f1a;padding:24px;font-family:Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#e6e8ee;">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#0f1629;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,0.06)">
              <tr>
                <td style="padding:0">
                  <div style="padding:28px 28px 0;background:linear-gradient(135deg,#ff5f6d 0%,#ffc371 100%);color:#0b0f1a;">
                    <div style="font-weight:800;letter-spacing:.4px;text-transform:uppercase;font-size:12px;opacity:.9">Safety Alert</div>
                    <div style="font-size:22px;font-weight:800;line-height:1.2;margin-top:6px">${exceeded} threshold exceeded</div>
                    <div style="font-size:13px;opacity:.85;margin-top:6px">Triggered after 5 consecutive readings • ${timestamp}</div>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:24px 28px 8px">
                  <div style="background:#0b1222;border:1px solid rgba(255,255,255,0.06);border-radius:12px;padding:16px 18px">
                    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
                      <span style="display:inline-block;height:10px;width:10px;border-radius:999px;background:linear-gradient(135deg,#ff5f6d,#ffc371);"></span>
                      <span style="font-weight:700;font-size:14px;color:#fefefe">Current readings</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">
                      ${alerts.mq4 ? `
                        <div style=\"background:#0f1629;border:1px solid rgba(255,255,255,0.06);border-radius:10px;padding:12px\">
                          <div style=\"font-size:12px;opacity:.7\">MQ-4 (Methane)</div>
                          <div style=\"display:flex;align-items:baseline;gap:8px;margin-top:4px\">
                            <div style=\"font-size:20px;font-weight:800;color:#ffb86b\">${latestData.mq4}</div>
                            <div style=\"font-size:12px;opacity:.7\">threshold ${thresholds.mq4}</div>
                          </div>
                        </div>` : ""}
                      ${alerts.mq135 ? `
                        <div style=\"background:#0f1629;border:1px solid rgba(255,255,255,0.06);border-radius:10px;padding:12px\">
                          <div style=\"font-size:12px;opacity:.7\">MQ-135 (Toxic gases)</div>
                          <div style=\"display:flex;align-items:baseline;gap:8px;margin-top:4px\">
                            <div style=\"font-size:20px;font-weight:800;color:#ffb86b\">${latestData.mq135}</div>
                            <div style=\"font-size:12px;opacity:.7\">threshold ${thresholds.mq135}</div>
                          </div>
                        </div>` : ""}
                    </div>
                  </div>
                  <div style="margin-top:16px;color:#c7cbda;font-size:13px;line-height:1.55">${advisory}</div>
                  <div style="margin-top:18px">
                    <a href="${DASHBOARD_URL}" style="display:inline-block;background:linear-gradient(135deg,#ff5f6d,#ffc371);color:#0b0f1a;text-decoration:none;font-weight:800;padding:10px 14px;border-radius:10px;font-size:13px;border:0">${DASHBOARD_CTA_LABEL}</a>
                  </div>
                </td>
              </tr>
              <tr>
                <td style="padding:18px 28px 28px;color:#8e95a9;font-size:12px;border-top:1px solid rgba(255,255,255,0.06)">
                  <div>You're receiving this because you enabled safety alerts.</div>
                  <div style="opacity:.7">Please do not reply to this automated email.</div>
                </td>
              </tr>
            </table>
          </div>
        `;
        const text = `Safety Alert: ${exceeded} threshold exceeded after 5 consecutive readings\n\n` +
          `Time: ${timestamp}\n` +
          `${alerts.mq4 ? `MQ-4 (Methane): ${latestData.mq4} (threshold ${thresholds.mq4})\n` : ""}` +
          `${alerts.mq135 ? `MQ-135 (Toxic gases): ${latestData.mq135} (threshold ${thresholds.mq135})\n` : ""}` +
          `\n${advisory}\n` +
          `\nOpen dashboard: ${DASHBOARD_URL}\n`;
        
        // Email all users
        const users = await User.find({}, "email").lean();
        const recipients = users.map((u) => u.email).filter(Boolean);
        if (recipients.length) {
          console.log(`Sending alert email to ${recipients.length} recipients`);
          await sendMail({ to: recipients, subject, text, html });
          console.log("Alert email sent successfully");
        } else {
          console.log("No recipients found for alert email");
        }
      }
      lastAlertState = alerts;
    } catch (e) {
      console.error("Alert email failed:", e.message);
    }
    res.json({ status: "ok" });
  } else {
    res.status(400).json({ status: "error", message: "Invalid data" });
  }
};

// Frontend GETs latest data + alert flags
const getSensorData = (req, res) => {
  const alerts = {
    mq4: latestData.mq4 > thresholds.mq4,
    mq135: latestData.mq135 > thresholds.mq135
  };
  res.json({ ...latestData, alerts });
};

export { updateSensorData, getSensorData };
