const express = require("express");
const router = express.Router();
const siswaController = require("../controllers/siswaController");

router.post("/", siswaController.createSiswa);          // Create
router.get("/", siswaController.getAllSiswa);           // Read all
router.get("/:kode", siswaController.getSiswaByKode);   // Read by kode
router.put("/:kode", siswaController.updateSiswa);      // Update
router.delete("/:kode", siswaController.deleteSiswa);   // Delete

module.exports = router;