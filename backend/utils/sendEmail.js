const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: 'webmail',
  host: "mail.readyplayers.net",
  port: 465,
  secure: true, // Use `true` for port 465, `false` for all other ports
  auth: {
    user: process.env.EMAIL_USERNAME,
    pass: process.env.EMAIL_PASS,
  },
});

async function mail(source, destination, subject, message ) {
    // send mail with defined transport object
    const info = await transporter.sendMail({
      from: '"'+process.env.EMAIL_USERNAME+'" <'+process.env.EMAIL_USERNAME+'>', // sender address
      to: destination, // list of receivers
      subject: subject, // Subject line
      text: "", // plain text body
      html: "<b>"+message+"</b>", // html body
    });
  
    return {
        success: true, 
        msg: "Le Mail a été envoyé avec succès",
        messageId: info.messageId
    }
}

module.exports= mail; 