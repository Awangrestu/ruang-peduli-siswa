const mysql = require('mysql2/promise')

const getUserByUsername = async (username) => {
    const [rows] = await db.execute(
        'SELECT * FROM users WHERE username = ? LIMIT 1',
        [username]
    )
    return rows[0] || null
}

const getUserById = async (id) => {
    const [rows] = await db.execute(
        'SELECT * FROM users WHERE id = ? LIMIT 1',
        [id]
    )
    return rows[0] || null
}

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "ruang_peduli_siswa"
});

module.exports = { getUserByUsername, getUserById, db }