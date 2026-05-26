const nodemailer = require('nodemailer');

// Ethereal is a fake SMTP service mostly used for testing
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: process.env.SMTP_PORT || 587,
    auth: {
        user: process.env.SMTP_USER || 'test-user',
        pass: process.env.SMTP_PASS || 'test-pass'
    }
});

const sendEmail = async (to, subject, html) => {
    try {
        if (!to) return;

        // In production, we'd only send if real credentials exist. For dev, we log it.
        if (process.env.NODE_ENV !== 'production' && !process.env.SMTP_USER) {
            console.log(`[Email Mock] To: ${to} | Subject: ${subject}`);
            return;
        }

        const info = await transporter.sendMail({
            from: '"Pothole Tracker" <noreply@potholetracker.com>',
            to,
            subject,
            html
        });
        console.log('Message sent: %s', info.messageId);
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

module.exports = { sendEmail };
