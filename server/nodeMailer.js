import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendEmail = async ({ to, subject, body }) => {
  console.log("BODY PREFIX:", JSON.stringify(body.slice(0, 150)));
  console.log("BODY TYPE:", typeof body);

  console.log("STARTS WITH HTML:", body.trimStart().startsWith("<div"));

  console.log("HAS NORMAL H2:", body.includes("<h2>"));

  console.log("HAS ESCAPED H2:", body.includes("&lt;h2&gt;"));
  const response = await transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to,
    subject,
    html: body,
  });
  return response;
};

export default sendEmail;
