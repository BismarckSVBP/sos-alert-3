import { transporter, sender } from "./nodemailer.config.js";
import { LOCATION_SHARING_EMAIL_TEMPLATE } from "./emailTemplates.js";

export const sendLocationLinkEmail = async (email, link) => {
  if (!link || !/^https?:\/\//i.test(link)) {
    throw new Error(`Invalid location link: ${link}`);
  }

  try {
    const response = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "📍 SOS Location Shared with You",
      html: LOCATION_SHARING_EMAIL_TEMPLATE.replaceAll("{link}", link),
    });

    console.log("Email sent successfully", response);
  } catch (error) {
    console.error("Error sending Location Sharing email:", error);
    throw new Error(`Error sending Location Sharing email: ${error.message}`);
  }
};
