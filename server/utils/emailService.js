const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: process.env.SMTP_PORT || 465,
    secure: process.env.SMTP_PORT == 465, 
    auth: {
        user: process.env.SMTP_USER || "hiringbeedatatech@gmail.com",
        pass: process.env.SMTP_PASS || "qyorfkrncniagouz",
    },
    tls: {
        rejectUnauthorized: false, 
    },
});



const sendEmail = async (to, subject, text, html) => {
    console.log(to, subject, text);
    
    try {
        const mailOptions = {
            from: `"Desi Connect" <${process.env.SMTP_USER || "hiringbeedatatech@gmail.com"}>`,
            to,
            subject,
            text,
            html,
        };

        const info = await transporter.sendMail(mailOptions);
        return info;
    } catch (error) {
        console.error("❌ Error sending email:", error);
        throw new Error("Email sending failed");
    }
};

module.exports = sendEmail;
