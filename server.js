const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

/* EMAIL TRANSPORT */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "sujithguptha12@gmail.com",
    pass: "imxwiadfsppkoalg"
  }
});

app.post("/contact", async (req, res) => {
  const { name, phone, email, message } = req.body;

  const mailOptions = {
    from: "sujithguptha12@gmail.com",
    to: ["transport@nivalisccs.co, sujithguptha12@gmail.com"],
    replyTo: email,
    subject: "New Call Request - Nivalis Website",
    text: `
New Call Request

Name: ${name}
Phone: ${phone}
Email: ${email}
Message: ${message}
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully");
    res.send("Request sent!");
  } catch (err) {
    console.log("Email error:", err);
    res.status(500).send("Email failed");
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
