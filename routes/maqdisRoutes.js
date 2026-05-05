const express = require("express");
const router = express.Router();
const maqdisController = require("../controllers/maqdisController");

// GET hello
router.get("/hello", maqdisController.hello);

// POST tambah data
router.post("/tambah", maqdisController.tambahData);

// POST hapus data
router.post("/hapus", maqdisController.hapusData);

// GET setoran
router.get("/setoran", maqdisController.getSetoran);

module.exports = router;