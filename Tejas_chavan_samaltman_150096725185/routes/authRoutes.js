const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const supabase = require("../config/supabase");

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, email and password are required",
      });
    }

    // Check if user already exists
    const { data: existingUser, error: checkError } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (checkError) {
      return res.status(500).json({
        message: "Error checking user",
        error: checkError.message,
      });
    }

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Store user in Supabase
    const { data, error } = await supabase
      .from("users")
      .insert([
        {
          username,
          email,
          password: hashedPassword,
        },
      ])
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        message: "Error registering user",
        error: error.message,
      });
    }

    // Don't send password back
    delete data.password;

    res.status(201).json({
      message: "User registered successfully",
      user: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find user
        const { data: user, error } = await supabase
            .from("users")
            .select("*")
            .eq("email", email)
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error finding user",
                error: error.message
            });
        }

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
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

// CREATE salon
router.post("/salons", async (req, res) => {
    try {
        const { name, city, address, rating } = req.body;

        if (!name || !city || !address) {
            return res.status(400).json({
                message: "Name, city and address are required"
            });
        }

        const { data, error } = await supabase
            .from("salons")
            .insert([
                {
                    name,
                    city,
                    address,
                    rating: rating || 0
                }
            ])
            .select()
            .single();

        if (error) {
            return res.status(500).json({
                message: "Error creating salon",
                error: error.message
            });
        }

        res.status(201).json({
            message: "Salon created successfully",
            salon: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

// GET salon by ID
router.get("/salons/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("salons")
            .select("*")
            .eq("id", id)
            .maybeSingle();

        if (error) {
            return res.status(500).json({
                message: "Error fetching salon",
                error: error.message
            });
        }

        if (!data) {
            return res.status(404).json({
                message: "Salon not found"
            });
        }

        res.status(200).json({
            salon: data
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

module.exports = router;
