
import nodemailer from 'nodemailer';

// Demo configuration - implies Gmail or standard SMTP
// In a real scenario, use environment variables
const transporter = nodemailer.createTransport({
    service: 'gmail', // Or use host/port for other providers
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendEmail = async (to: string, subject: string, html: string) => {
    try {
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.log('---------------------------------------------------');
            console.log('⚠️  EMAIL MOCK (Missing Credentials) ⚠️');
            console.log(`To: ${to}`);
            console.log(`Subject: ${subject}`);
            console.log('---------------------------------------------------');
            return;
        }

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to,
            subject,
            html,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.messageId);
        return info;
    } catch (error) {
        console.error('Error sending email:', error);
        // Don't throw logic error to prevent crashing the main flow
    }
};

export const getConfirmationTemplate = (name: string, type: 'TEC' | 'STARTUP') => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9fafb; padding: 40px 20px; color: #111827;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 0; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);">
        
        <!-- Header -->
        <div style="background: #111827; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 1px;">E-CELL MET</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 30px;">
            <h2 style="color: #111827; margin-top: 0; font-size: 22px; font-weight: 600;">Application Received</h2>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Hi ${name},</p>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                Thank you for applying to the <strong>${type === 'TEC' ? 'Technical Crew' : 'Startup Program'}</strong>. 
                We have successfully received your submission.
            </p>

            <!-- Status Box -->
            <div style="background-color: #fffbeb; border: 1px solid #fcd34d; border-radius: 8px; padding: 20px; margin: 25px 0; text-align: center;">
                <p style="margin: 0; color: #92400e; font-weight: 600; text-transform: uppercase; font-size: 12px; letter-spacing: 1px;">Current Status</p>
                <div style="margin-top: 5px; font-size: 20px; font-weight: 700; color: #d97706; display: flex; align-items: center; justify-content: center; gap: 8px;">
                    <span style="font-size: 24px;">⏳</span> PENDING REVIEW
                </div>
            </div>

            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                Our team is currently reviewing your details. We will notify you via email once a decision has been made regarding your application. 
            </p>
            
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
                Best Regards,<br>
                <strong>E-Cell MET Team</strong>
            </p>
        </div>

        <!-- Footer -->
        <div style="background-color: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280;">
            &copy; ${new Date().getFullYear()} E-Cell MET. All rights reserved.<br>
            MET Bhujbal Knowledge City, Adgaon, Nashik.
        </div>
    </div>
</div>
`;

export const getStatusUpdateTemplate = (name: string, status: 'approved' | 'rejected', type: 'TEC' | 'STARTUP') => `
<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9fafb; padding: 40px 20px; color: #111827;">
    <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 0; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);">
        
        <!-- Header -->
        <div style="background: #111827; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; letter-spacing: 1px;">E-CELL MET</h1>
        </div>

        <!-- Content -->
        <div style="padding: 40px 30px;">
            <h2 style="color: #111827; margin-top: 0; font-size: 22px; font-weight: 600;">Status Update</h2>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Hi ${name},</p>
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
                There has been an update to your application for the <strong>${type === 'TEC' ? 'Technical Crew' : 'Startup Program'}</strong>.
            </p>

            <!-- Status Box -->
            <div style="background-color: ${status === 'approved' ? '#ecfdf5' : '#fef2f2'}; border: 1px solid ${status === 'approved' ? '#6ee7b7' : '#fca5a5'}; border-radius: 8px; padding: 20px; margin: 25px 0; text-align: center;">
                <p style="margin: 0; color: ${status === 'approved' ? '#065f46' : '#991b1b'}; font-weight: 600; text-transform: uppercase; font-size: 12px; letter-spacing: 1px;">New Status</p>
                <div style="margin-top: 5px; font-size: 20px; font-weight: 700; color: ${status === 'approved' ? '#059669' : '#dc2626'}; display: flex; align-items: center; justify-content: center; gap: 8px;">
                    <span style="font-size: 24px;">${status === 'approved' ? '✅' : '❌'}</span> ${status.toUpperCase()}
                </div>
            </div>

            ${status === 'approved'
        ? `<p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Congratulations! We are excited to move forward with your application. We will contact you shortly with the next steps regarding the induction/onboarding process.</p>`
        : `<p style="color: #4b5563; font-size: 16px; line-height: 1.6;">Thank you for your interest and effort. After careful consideration, we regret to inform you that we cannot proceed with your application at this time. We encourage you to apply again in the future.</p>`
    }
            
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6; border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px;">
                Best Regards,<br>
                <strong>E-Cell MET Team</strong>
            </p>
        </div>

        <!-- Footer -->
        <div style="background-color: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280;">
            &copy; ${new Date().getFullYear()} E-Cell MET. All rights reserved.<br>
            MET Bhujbal Knowledge City, Adgaon, Nashik.
        </div>
    </div>
</div>
`;
