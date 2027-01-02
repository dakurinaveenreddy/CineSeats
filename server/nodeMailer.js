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
  console.log("FINAL BODY:", body);
  console.log("BODY TYPE:", typeof body);
  const response = await transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to,
    subject,
    html: `<h1>Hello Naveen</h1><p>HTML EMAIL TEST</P>`,
  });
  return response;
};

export default sendEmail;
