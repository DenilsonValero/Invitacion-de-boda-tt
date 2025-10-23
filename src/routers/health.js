const { Router } = require('express')
const db = require('../conections/DB.js');
const router = Router();

/* router.get('/', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'API is healthy' });
}); */


/* router.get('/', (req, res) => {
    db.query('SELECT * FROM admin_users LIMIT 5', (err,result) => {
        if (err) {
            return res.status(500).json({ msg: 'Error al consultar la base de datos', error: err });
        }
        return res.status(200).json({ msg: 'Admins encontrados:', result });
    });
}); */
router.post("/", (req, res) => {
    const {Nombre,Email,Contraseña,event_id} = req.body;
    console.log(req.body);
    
    const Inser = "INSERT INTO guests (Nombre, Email, Contraseña,event_id) VALUES (?,?,?,?)";
    db.query(Inser, [Nombre,Email,Contraseña,event_id], (err, result) => {
        if (err) {
            return res.status(500).json({ msg: "Error al insertar en la base de datos", error: err });
        }   
        return res.status(201).json({ msg: "Invitado asociado",id: result.insertId });
    });
});
router.get("/" , (req, res) => {
    const guests = "SELECT * FROM guests";
    db.query(guests, (err, result) => {
        if (err) {
            return res.status(500).json({ msg: "Error al obtener los invitados", error: err });
        }
        return res.status(200).json({ msg: "Invitados obtenidos", guests: result });
    });
});
module.exports = router;