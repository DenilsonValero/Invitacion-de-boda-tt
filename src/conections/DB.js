const db= require('mysql2');


const conexion= db.createConnection({
    host: process.env.DB_HOST ||'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || 'Denigvm10',
    database: process.env.DB_NAME ||'wedding-invitation-tt'
}); 

conexion.connect((err)=>{
    if(err){
        console.log('Error al conectar a la Base: '+ err);
        return;
    }
    console.log('Base de datos conectada');
});

module.exports= conexion;