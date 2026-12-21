
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Pallavi Portfolio Backend is Running!");
});

// Contact Form API
app.post("/api/contact", async (req, res) => {

    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required!"
        });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address!"
        });
    }

    try {
        const response = await fetch(
            "https://api.brevo.com/v3/smtp/email",
            {
                method: "POST",
                headers: {
                    "api-key": process.env.BREVO_API_KEY,
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    sender: {
                        name: "Pallavi Gaikwad",
                        email: process.env.EMAIL_USER
                    },
                    to: [
                        {
                            email: process.env.EMAIL_USER,
                            name: "Pallavi Gaikwad"
                        }
                    ],
                    replyTo: {
                        email: email,
                        name: name
                    },
                    subject: `Portfolio Contact: ${subject}`,
                    textContent: `
New message from your Portfolio

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
                    `
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            console.error("Brevo API Error:", result);

            return res.status(500).json({
                success: false,
                message: "Unable to send email. Please try again."
            });
        }

        console.log("EMAIL SENT SUCCESSFULLY!");
        console.log("Brevo Message ID:", result.messageId);

        return res.status(200).json({
            success: true,
            message: "Thank you! Your message has been received."
        });

    } catch (error) {
        console.error("Email Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send email. Please try again."
        });
    }
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log("Brevo API configuration:", 
        process.env.BREVO_API_KEY ? "Loaded" : "Missing"
    );
});
