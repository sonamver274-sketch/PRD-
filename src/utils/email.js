import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (options) => {
  const mailGenerate = new Mailgen({
    theme:"default",
    product: {
      name: "Task Manager",
      link: "https://taskmanagelink.com",
    },
  });
  const emailTextual = mailGenerate.generatePlaintext(options.mailgenContent);
  const emailHtml = mailGenerate.generatePlaintext(options.mailgenContent);

  const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    },
  });
  const mail = {
    from: "mail",
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml,
  };
  try {
    await transporter.sendMail(mail);
  } catch (error) {
    console.error(
      "email service failed silentely . make sure that you have provided your MAILTRAP creditials in the .env file ",
    );
  }
};

const emailVerificationMailgenContent = (username, verification) => {
  return {
    body: {
      name: username,
      intro: "welcome to our app we are excited to have you on board",
      action: {
        instructions: "To get started with Mailgen, please click here:",
        button: {
          color: "#22BC66",
          text: "Confirm your account",
          link: verification,
        },
      },
      outro:
        "need help, or have question? just reply to this email, we'd love to help  ",
    },
  };
};

const forgetPasswordMailgenContent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro: "we got request to reset the password of your account",
      action: {
        instructions:
          "to reset your password click of the following button or link",
        button: {
          color: "#bc225814",
          text: "reset password",
          link: passwordResetUrl,
        },
      },
      outro:
        "need help, or have question? just reply to this email, we'd love to help  ",
    },
  };
};
export {
  emailVerificationMailgenContent,
  forgetPasswordMailgenContent,
  sendEmail,
};
