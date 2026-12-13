import pool from '../config/db.js';

export const getAllPrestasi = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        p.id_prestasi,
        p.nisn,
        s.nama_lengkap,
        s.kelas,
        p.id_ekskul,
        e.nama_ekskul,
        p.peringkat
      FROM prestasi p
      INNER JOIN siswa s ON p.nisn = s.nisn
      INNER JOIN ekskul e ON p.id_ekskul = e.id_ekskul
      ORDER BY p.id_prestasi DESC
    `);
    res.status(200).json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createPrestasi = async (req, res) => {
  try {
    const { nisn, id_ekskul, peringkat } = req.body;

    if (!nisn || !id_ekskul || !peringkat) {
      return res.status(400).json({
        success: false,
        message: 'Siswa, ekstrakurikuler, dan peringkat/prestasi wajib diisi.'
      });
    }

    const [result] = await pool.query(
      'INSERT INTO prestasi (nisn, id_ekskul, peringkat) VALUES (?, ?, ?)',
      [nisn, id_ekskul, peringkat]
    );

    res.status(201).json({
      success: true,
      message: 'Prestasi siswa berhasil ditambahkan.',
      id: result.insertId
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deletePrestasi = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM prestasi WHERE id_prestasi = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Data prestasi tidak ditemukan.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Data prestasi berhasil dihapus.'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};