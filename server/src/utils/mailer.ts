import nodemailer from "nodemailer";

interface SendEmailProps {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendEmail = async ({
  to,
  subject,
  text,
  html,
  replyTo,
}: SendEmailProps) => {
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject,
    text,
    html,
    replyTo,
  });
};
