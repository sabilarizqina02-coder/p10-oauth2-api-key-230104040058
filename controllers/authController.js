// controllers/authController.js

const User = require("../models/User");
const generateToken = require("../utils/generateToken");

/**
 * Handler untuk proses login dan pemberian Access Token
 * Simulasi Token Grant
 * POST /api/v1/auth/token
 */
const authUser = async (req, res) => {
  const { username, password } = req.body;

  // 1. Cari pengguna berdasarkan username
  const user = await User.findOne({ username });

  // 2. Validasi kredensial
  //   - Pastikan user ada
  //   - Cocokkan password menggunakan bcrypt (via matchPassword)
  if (user && (await user.matchPassword(password))) {
    // 3. Jika valid, buat token
    const token = generateToken(user._id, user.role);

    // 4. Kirimkan token dalam format standar OAuth 2.0
    return res.status(200).json({
      token_type: "Bearer",
      access_token: token,
      expires_in: "7d",
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } else {
    // Jika tidak valid → kirim 401 Unauthorized
    return res.status(401).json({
      message: "Otentikasi Gagal: Username atau Password tidak valid.",
    });
  }
};

module.exports = { authUser };
