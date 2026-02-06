import nodemailer from "nodemailer"

export const sendMail = async (to, subject, text) =>{
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.MAIL_TRAP_SMTP_HOST,
            port: process.env.MAIL_TRAP_SMTP_PORT ,
            secure: false, // true for 465, false for other ports
            auth: {
                user: process.env.MAIL_TRAP_SMTP_USER ,
                pass: process.env.MAIL_TRAP_SMTP_PASS,
            },
        });

        const info = await transporter.sendMail({
            from: '"Inngest TMS',
            to ,
            subject ,
            text , // plain‑text body
        });

        console.log("Message sent:", info.messageId);
        return info;

    } catch (error) {
        console.log("Mail Eroor :", error.message);
        throw error;
    }
}