const db = require("../db");

// CREATE - Tambah siswa
exports.createSiswa = (req, res) => {
    const { kode, nama, alamat, tgl, jurusan } = req.body;
    db.query(
        "INSERT INTO siswa (kode, nama, alamat, tgl, jurusan) VALUES (?, ?, ?, ?, ?)",
        [kode, nama, alamat, tgl, jurusan],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Siswa berhasil ditambahkan", kode: kode });
        }
    );
};

// READ - Semua siswa
exports.getAllSiswa = (req, res) => {
    db.query("SELECT * FROM siswa", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// READ - Siswa by kode
exports.getSiswaByKode = (req, res) => {
    const { kode } = req.params;
    db.query("SELECT * FROM siswa WHERE kode = ?", [kode], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Siswa tidak ditemukan" });
        res.json(result[0]);
    });
};

// UPDATE - Siswa by kode
exports.updateSiswa = (req, res) => {
    const { kode } = req.params;
    const { nama, alamat, tgl, jurusan } = req.body;
    db.query(
        "UPDATE siswa SET nama=?, alamat=?, tgl=?, jurusan=? WHERE kode=?",
        [nama, alamat, tgl, jurusan, kode],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: "Siswa berhasil diupdate" });
        }
    );
};

// DELETE - Siswa by kode
exports.deleteSiswa = (req, res) => {
    const { kode } = req.params;
    db.query("DELETE FROM siswa WHERE kode=?", [kode], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Siswa berhasil dihapus" });
    });
};