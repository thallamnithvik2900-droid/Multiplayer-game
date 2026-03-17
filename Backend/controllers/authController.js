const jwt = require("jsonwebtoken");

exports.loginUser = async (req, res) => {

  const { email, password } = req.body;

  // dummy user (for now)
  if (email === "test@gmail.com" && password === "123456") {

    const token = jwt.sign(
      { email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({
      success: true,
      token
    });
  }

  res.status(401).json({ message: "Invalid credentials" });
};