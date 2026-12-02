const bcrypt = require('bcrypt')
const localStrategy = require('passport-local').Strategy
const { pool } = require('../databaseConfig/dbConfig')

const initialize = (passport, getUserByUsername) => {
    const authenticateUser = async (username, password, done) => {
        const user = await getUserByUsername(username)
        if(user == null){
            return done(null, false, { message: 'Akun kamu tidak terdaftar'})
        }

        try{
            if(await bcrypt.compare(password, user.password_hash)){
                return done(null, user)
            } else {
                return done(null, false, { message: 'Password salah'})
            }
        } catch (err) {
            return done(err)
            
        }
    }
    passport.use(new localStrategy({ usernameField: 'username'}, authenticateUser))
    passport.serializeUser((user, done) => { done(null, user.id)})
    passport.deserializeUser( async (id, done) => {
        try{
            const [rows] = await pool.query('select * from users where id = ?', [id])
            return done(null, rows[0] || null)
        } catch (err){
            return done(err)
        }
    })
}

module.exports = initialize