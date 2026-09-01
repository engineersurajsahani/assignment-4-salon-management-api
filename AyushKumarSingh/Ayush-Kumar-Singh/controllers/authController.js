const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const supabase = require("../config/db");

const SALT_ROUNDS = 10;

async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ message: "username, email and password are all required" });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const { data, error } = await supabase
      .from("users")
      .insert([{ username, email, password: passwordHash }])
      .select("id, username, email");

    if (error) {
      return res.status(400).json({ message: "Could not create account", error: error.message });
    }

    return res.status(201).json({ message: "Account created", user: data[0] });
  } catch (err) {
    return res.status(500).json({ message: "Unexpected server error", error: err.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const { data: user, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

    if (error || !user) {
      return res.status(401).json({ message: "Incorrect email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect email or password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    return res.status(200).json({ message: "Logged in", token });
  } catch (err) {
    return res.status(500).json({ message: "Unexpected server error", error: err.message });
  }
}

module.exports = { register, login };
