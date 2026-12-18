export const VERIFICATION_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Email Verification</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f1f1f1; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
    <div style="background-color: #d32f2f; padding: 20px; color: white; text-align: center;">
      <h2 style="margin: 0;">SOS-Alert Email Verification</h2>
    </div>
    <div style="padding: 20px;">
      <p>Hello,</p>
      <p>Thank you for registering with <strong>SOS-Alert</strong>! Use the code below to verify your email:</p>
      <div style="text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #d32f2f; margin: 30px 0;">
        {verificationCode}
      </div>
      <p>This code is valid for 15 minutes. Please do not share it.</p>
      <p>If you didn't initiate this, you can ignore this message.</p>
      <p>Best regards,<br />The SOS-Alert Team</p>
    </div>
    <div style="text-align: center; background-color: #fafafa; padding: 10px; color: #999; font-size: 12px;">
      This is an automated message. Please do not reply.
    </div>
  </div>
</body>
</html>
`;
export const PASSWORD_RESET_REQUEST_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Password Reset Request</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f1f1f1; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
    <div style="background-color: #d32f2f; padding: 20px; text-align: center; color: white;">
      <h2 style="margin: 0;">Reset Your SOS-Alert Password</h2>
    </div>
    <div style="padding: 20px;">
      <p>Hello,</p>
      <p>We received a request to reset your SOS-Alert password. Click the button below to proceed:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="{resetURL}" style="background-color: #d32f2f; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">Reset Password</a>
      </div>
      <p>This link is valid for 1 hour.</p>
      <p>If you didn't request a password reset, just ignore this email.</p>
      <p>Best regards,<br />The SOS-Alert Team</p>
    </div>
    <div style="text-align: center; background-color: #fafafa; padding: 10px; color: #999; font-size: 12px;">
      This is an automated message. Please do not reply.
    </div>
  </div>
</body>
</html>
`;
export const PASSWORD_RESET_SUCCESS_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Password Reset Success</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f1f1f1; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
    <div style="background-color: #388e3c; padding: 20px; text-align: center; color: white;">
      <h2 style="margin: 0;">Your SOS-Alert Password Has Been Reset</h2>
    </div>
    <div style="padding: 20px;">
      <p>Hello,</p>
      <p>We're confirming that your SOS-Alert password has been successfully reset.</p>
      <div style="text-align: center; margin: 30px;">
        <div style="background-color: #388e3c; color: white; width: 50px; height: 50px; line-height: 50px; border-radius: 50%; display: inline-block; font-size: 30px;">✓</div>
      </div>
      <p>If this wasn't you, please contact our support team immediately.</p>
      <p>Security Tips:</p>
      <ul>
        <li>Use strong and unique passwords</li>
        <li>Enable two-factor authentication</li>
        <li>Avoid using the same password on multiple platforms</li>
      </ul>
      <p>Stay safe,<br />The SOS-Alert Team</p>
    </div>
    <div style="text-align: center; background-color: #fafafa; padding: 10px; color: #999; font-size: 12px;">
      This is an automated message. Please do not reply.
    </div>
  </div>
</body>
</html>
`;
export const WELCOME_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to SOS-Alert</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f1f1f1; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
    <div style="background-color: #1976d2; padding: 20px; color: white; text-align: center;">
      <h2 style="margin: 0;">Welcome to SOS-Alert, {userName}!</h2>
    </div>
    <div style="padding: 20px;">
      <p>We're thrilled to have you join SOS-Alert 🚨</p>
      <p>Get started by:</p>
      <ul>
        <li>Exploring your dashboard</li>
        <li>Setting up emergency contacts</li>
        <li>Trying our real-time SOS features</li>
      </ul>
      <p>If you need help, our support team is here for you.</p>
      <p>Warm regards,<br />The SOS-Alert Team</p>
    </div>
    <div style="text-align: center; background-color: #fafafa; padding: 10px; color: #999; font-size: 12px;">
      This is an automated message. Please do not reply.
    </div>
  </div>
</body>
</html>
`;
export const CONTACT_US_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Contact Message</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f1f1f1; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
    <div style="background-color: #1976d2; padding: 20px; text-align: center; color: white;">
      <h2 style="margin: 0;">SOS-Alert - New Contact Request</h2>
    </div>
    <div style="padding: 20px;">
      <p><strong>Sender Name:</strong> {userName}</p>
      <p><strong>Sender Email:</strong> {userEmail}</p>
      <p><strong>Message:</strong></p>
      <div style="background-color: #fafafa; padding: 15px; border: 1px solid #ddd; border-radius: 5px; white-space: pre-wrap;">
        {userMessage}
      </div>
      <p>Please respond to this query as soon as possible.</p>
      <p>Regards,<br />SOS-Alert System</p>
    </div>
    <div style="text-align: center; background-color: #fafafa; padding: 10px; color: #888; font-size: 12px;">
      This message was submitted from the SOS-Alert app.
    </div>
  </div>
</body>
</html>
`;
export const CONTACT_US_EMAIL_TEMPLATE_COPY_TO_USER = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>We Received Your Message</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f1f1f1; padding: 20px;">
  <div style="max-width: 600px; margin: auto; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
    <div style="background-color: #1976d2; padding: 20px; color: white; text-align: center;">
      <h2 style="margin: 0;">Your Message Has Been Received</h2>
    </div>
    <div style="padding: 20px;">
      <p>Hello <strong>{userName}</strong>,</p>
      <p>Thank you for contacting SOS-Alert. We’ve received your message and will get back to you shortly.</p>
      <div style="margin: 20px 0;">
        <p><strong>Your Details:</strong></p>
        <ul>
          <li>Name: {userName}</li>
          <li>Email: {userEmail}</li>
        </ul>
      </div>
      <div>
        <p><strong>Your Message:</strong></p>
        <div style="background-color: #fafafa; padding: 15px; border: 1px solid #ddd; border-radius: 5px; white-space: pre-wrap;">
          {userMessage}
        </div>
      </div>
      <p>Best regards,<br />The SOS-Alert Team</p>
    </div>
    <div style="text-align: center; background-color: #fafafa; padding: 10px; color: #888; font-size: 12px;">
      This is an automated message. You will receive a response soon.
    </div>
  </div>
</body>
</html>
`;
export const LOCATION_SHARING_EMAIL_TEMPLATE = `
<div style="font-family: Arial, sans-serif; background-color: #fff3f3; padding: 20px; border-radius: 10px;">
  <h2 style="color: #d32f2f;">🚨 SOS-Alert - Live Emergency Alert</h2>
  <p>Hello,</p>
  <p>This is an emergency notification from <strong>SOS-Alert</strong>. The sender has initiated an SOS and shared the following with you:</p>

  <ul style="margin: 20px 0; padding-left: 20px;">
    <li><strong>Live Location:</strong> Real-time tracking of the sender’s current position</li>
    <li><strong>Live Media Stream:</strong> Live video/audio feed from the sender's device</li>
  </ul>

  <div style="text-align: center; margin: 30px 0;">
    <a href="{locationLink}" target="_blank" style="display: inline-block; background-color: #d32f2f; color: white; padding: 12px 20px; margin: 10px 5px; text-decoration: none; border-radius: 5px; font-weight: bold;">
      View Live Location
    </a>
    <a href="{mediaLink}" target="_blank" style="display: inline-block; background-color: #1976d2; color: white; padding: 12px 20px; margin: 10px 5px; text-decoration: none; border-radius: 5px; font-weight: bold;">
      Watch Live Media
    </a>
  </div>

  <p>If you believe this message was sent in error, you can safely ignore it.</p>
  <hr />
  <small style="color: #888;">This is an automated emergency alert from SOS-Alert. Please do not reply.</small>
</div>
`;
