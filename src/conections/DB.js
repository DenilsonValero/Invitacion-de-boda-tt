const db= require('mysql2');


const conexion= db.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Denigvm10',
    database: 'sistema_ventas'
}); 

conexion.connect((err)=>{
    if(err){
        console.log('Error al conectar a la Base: '+ err);
        return;
    }
    console.log('Base de datos conectada');
});

module.exports= conexion;