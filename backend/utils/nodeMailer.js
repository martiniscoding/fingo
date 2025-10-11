import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 465,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.GMAIL,
    pass: process.env.GMAIL_PASS,
  },
});
export const sendMail = async (to, otp) => {
  try{
    await transporter.sendMail({
    from: process.env.GMAIL,
    to: to,
    subject: "reset your password",
    html: `<b> ${otp} it expires in 5 minutes </b>`,
  });
  }
  catch(e){
    console.log(`error is comming from sendmail ${e.message} `)
  }
};
