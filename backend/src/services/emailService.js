import nodemailer from 'nodemailer';

/**
 * Nodemailer Transporter Service
 * Supports Gmail SMTP (with App Password) or test accounts.
 * Always prints the OTP directly in the terminal as well so development is never blocked.
 */
let transporter = null;

function getTransporter() {
  if (transporter) return transporter;

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (emailUser && emailPass) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });
  } else {
    // Development fallback transporter
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      auth: {
        user: 'ethereal.user@ethereal.email',
        pass: 'ethereal.pass',
      },
    });
  }
  return transporter;
}

export async function sendOTPEmail(toEmail, otpCode) {
  console.log(`\n========================================`);
  console.log(`📧 [EMAIL OTP] Verification Code for ${toEmail}:`);
  console.log(`🔑 CODE: ${otpCode}`);
  console.log(`========================================\n`);

  const mailOptions = {
    from: `"Atelier Heritage" <${process.env.EMAIL_USER || 'atelier@artisan.store'}>`,
    to: toEmail,
    subject: `Your Atelier Heritage Verification Code: ${otpCode}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 24px; background-color: #FAF9F5; border: 1px solid #E6E2D8; border-radius: 8px;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h3 style="letter-spacing: 2px; color: #B08D3C; font-size: 11px; margin: 0; text-transform: uppercase;">MAISON DE L’ARTISAN</h3>
          <h1 style="color: #14352A; font-size: 26px; margin: 6px 0 0; font-weight: 700;">Atelier Heritage</h1>
        </div>
        <p style="color: #4A4A45; font-size: 15px; line-height: 24px;">Welcome back. Please enter the following single-use verification code to authenticate your session:</p>
        <div style="background-color: #1F4D3A; color: #FFFFFF; font-size: 32px; font-weight: bold; letter-spacing: 8px; text-align: center; padding: 18px; border-radius: 6px; margin: 24px 0;">
          ${otpCode}
        </div>
        <p style="color: #6B6B63; font-size: 13px; line-height: 20px;">This security code will expire in 10 minutes. If you did not request this login, you can safely ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #E6E2D8; margin: 24px 0;" />
        <p style="color: #8C8C85; font-size: 11px; text-align: center; margin: 0;">Kyoto & Paris Atelier • Handcrafted Living Goods</p>
      </div>
    `,
  };

  try {
    const transport = getTransporter();
    await transport.sendMail(mailOptions);
    console.log(`✅ [Nodemailer] Successfully dispatched OTP email to ${toEmail}`);
    return { success: true };
  } catch (error) {
    console.warn(`⚠️ [Nodemailer] SMTP send note: ${error.message}`);
    // Return success: true so user can still enter the code printed in terminal even if SMTP credentials aren't set
    return { success: true, warning: error.message };
  }
}
