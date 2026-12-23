// The email the chamber gets when someone sends the contact form.
//
// Email programs aren't browsers: tables, inline styles and common fonts only,
// and everything a visitor typed is escaped before it goes in. The seal is the
// one picture, and the email still reads fine if a program blocks it.

import { chamber } from "@/lib/chamber";
import type { ContactValues, Reason } from "@/lib/contact";

// The site's colors, from app/globals.css (email can't read those)
const navy = "#1D3A5C";
const sky = "#4FA3D9";
const green = "#7AB33C";
const cream = "#F4F1E8";
const paper = "#FBF9F3";
const charcoal = "#26303B";
const stone = "#5E6874";
const border = "#E5DFD1";

const heading = "font-family:Outfit,'Trebuchet MS',Verdana,sans-serif;font-weight:700;";
const body = "font-family:'Nunito Sans','Segoe UI',Helvetica,Arial,sans-serif;";

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** One line of the details: what it is on the left, what they typed on the right. */
function row(label: string, valueHtml: string) {
  return `<tr>
  <td width="80" valign="top" style="${body}font-size:16px;line-height:24px;color:${stone};padding:12px 12px 12px 0;border-bottom:1px solid ${border};">${label}</td>
  <td valign="top" style="${body}font-size:16px;line-height:24px;font-weight:700;color:${charcoal};padding:12px 0;border-bottom:1px solid ${border};word-break:break-word;">${valueHtml}</td>
</tr>`;
}

export function buildContactEmail(reason: Reason, v: ContactValues) {
  const name = escapeHtml(v.name);
  const email = escapeHtml(v.email);
  const replyHref = `mailto:${encodeURIComponent(v.email)}?subject=${encodeURIComponent(
    `Your message to the ${chamber.name}`,
  )}`;
  const phoneHref = `tel:${v.phone.replace(/[^\d+]/g, "")}`;

  const subject = `${reason.label}: ${v.name}`;

  const text = [
    `${reason.label}`,
    "",
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    ...(v.phone ? [`Phone: ${v.phone}`] : []),
    "",
    "Message:",
    v.message,
    "",
    `Sent from the contact form at ${chamber.siteUrl}/contact`,
    `Reply to this email to answer ${v.name}.`,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:${cream};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${cream};">
<tr><td align="center" style="padding:28px 14px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;background-color:${paper};border:1px solid ${border};">
    <tr><td align="center" style="background-color:${navy};padding:28px 24px 24px;">
      <img src="${chamber.siteUrl}/apple-icon.png" width="88" height="88" alt="" style="display:block;border:0;border-radius:44px;">
      <p style="${heading}margin:14px 0 0;font-size:18px;line-height:24px;color:${cream};">${escapeHtml(chamber.name)}</p>
    </td></tr>
    <tr><td height="6" style="height:6px;font-size:0;line-height:0;background-color:${green};">&nbsp;</td></tr>
    <tr><td height="6" style="height:6px;font-size:0;line-height:0;background-color:${sky};">&nbsp;</td></tr>
    <tr><td style="padding:32px 28px 36px;">
      <h1 style="${heading}margin:0 0 18px;font-size:28px;line-height:34px;color:${navy};">${escapeHtml(reason.label)}</h1>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${border};">
        ${row("Name", name)}
        ${row("Email", `<a href="${replyHref}" style="color:${navy};">${email}</a>`)}
        ${v.phone ? row("Phone", `<a href="${phoneHref}" style="color:${navy};">${escapeHtml(v.phone)}</a>`) : ""}
      </table>
      <p style="${body}margin:24px 0 32px;font-size:17px;line-height:27px;color:${charcoal};word-break:break-word;">${escapeHtml(v.message).replace(/\r?\n/g, "<br>")}</p>
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="background-color:${navy};border-radius:30px;">
          <a href="${replyHref}" style="${heading}display:inline-block;padding:14px 30px;font-size:16px;line-height:20px;color:${cream};text-decoration:none;">Reply to ${name}</a>
        </td>
      </tr></table>
    </td></tr>
  </table>
  <p style="${body}margin:18px 0 0;font-size:14px;line-height:21px;color:${stone};">Sent from the contact form on your website.</p>
</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}
