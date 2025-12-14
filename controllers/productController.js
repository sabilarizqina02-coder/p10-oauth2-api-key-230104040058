// controllers/productController.js

const Product = require("../models/Product");

// ===============================================================
// 1. HANDLER PUBLIC (API Key Protected)
//    GET /api/v1/products/public
// ===============================================================
const getPublicProducts = async (req, res) => {
  try {
    const products = await Product.find().select("__v");

    // Data API Key disematkan di req.apikey oleh middleware (Langkah 3)
    const keyOwner = req.apikey ? req.apikey.owner : "N/A";

    res.status(200).json({
      message: `Daftar Produk berhasil diambil. Akses: API Key (${keyOwner})`,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching public products:", error.message);
    res.status(500).json({ message: "Gagal mengambil data produk publik." });
  }
};

// ===============================================================
// 2. HANDLER PRIVAT (JWT Protected & Role Based)
// ===============================================================

/**
 * Handler untuk membuat produk baru (Akses Privat).
 * POST /api/v1/products/private
 */
const createProduct = async (req, res) => {
  const { id, role } = req.user;

  // 🔐 LOGIKA OTORISASI: Hanya Admin yang Boleh Membuat
  if (role !== "admin") {
    return res.status(403).json({
      message: `Akses Ditolak: Anda (${role}) tidak memiliki izin (Admin diperlukan) untuk membuat produk.`,
    });
  }

  try {
    const newProduct = await Product.create(req.body);
    res.status(201).json({
      message: `Produk berhasil dibuat oleh ${role} (ID: ${id})`,
      data: newProduct,
    });
  } catch (error) {
    console.error("Error creating product:", error.message);
    res.status(500).json({
      message: "Gagal membuat produk.",
      details: error.message,
    });
  }
};

/**
 * Handler untuk memperbarui produk (Akses Privat).
 * PUT /api/v1/products/private/:id
 */
const updateProduct = async (req, res) => {
  const { role } = req.user;

  // 🔐 LOGIKA OTORISASI: Hanya Admin yang Boleh Mengedit
  if (role !== "admin") {
    return res.status(403).json({
      message: `Akses Ditolak: Anda (${role}) tidak memiliki izin (Admin diperlukan) untuk mengedit produk.`,
    });
  }

  const { id } = req.params;

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    }).select("__v");

    if (!updatedProduct) {
      return res.status(404).json({ message: "Produk tidak ditemukan." });
    }

    res.status(200).json({
      message: "Produk berhasil diperbarui.",
      data: updatedProduct,
    });
  } catch (error) {
    console.error("Error updating product:", error.message);
    res.status(500).json({
      message: "Gagal memperbarui produk.",
      details: error.message,
    });
  }
};

/**
 * Handler untuk menghapus produk (Akses Privat).
 * DELETE /api/v1/products/private/:id
 */
const deleteProduct = async (req, res) => {
  const { role } = req.user;

  // 🔐 LOGIKA OTORISASI: Hanya Admin yang Boleh Menghapus
  if (role !== "admin") {
    return res.status(403).json({
      message: `Akses Ditolak: Anda (${role}) tidak memiliki izin (Admin diperlukan) untuk menghapus produk.`,
    });
  }

  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Produk tidak ditemukan." });
    }

    res.status(200).json({ message: "Produk berhasil dihapus." });
  } catch (error) {
    console.error("Error deleting product:", error.message);
    res.status(500).json({
      message: "Gagal menghapus produk.",
    });
  }
};

// ===============================================================
// EKSPOR SEMUA FUNGSI
// ===============================================================
module.exports = {
  getPublicProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
