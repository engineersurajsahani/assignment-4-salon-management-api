const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const supabase = require("./config/db");

require("dotenv").config();

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(
        new Date().toISOString(),
        req.method,
        req.path
    );

    next();
});

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Salon APIs"
    });
});


app.post("/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Username, email and password are required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const { data, error } = await supabase
            .from("users")
            .insert([
                {
                    username,
                    email,
                    password: hashedPassword
                }
            ])
            .select();

        if (error) {
            return res.status(400).json({
                message: "User registration failed",
                error: error.message
            });
        }

        res.status(201).json({
            message: "User registered successfully",
            user: data[0]
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const { data, error } = await supabase
            .from("users")
            .select("*")
            .eq("email", email)
            .single();

        if (error || !data) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            data.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: data.id,
                email: data.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


const salonRouter = require("./router/salonrouter");

app.use("/", salonRouter);

const PORT = process.env.PORT || 4000;

app.listen(PORT, (err) => {
    if (err) {
        console.error("Failed to start server:", err);
        process.exit(1);
    }
    console.log(`Server running on port ${PORT}`);
});