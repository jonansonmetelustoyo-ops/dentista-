const express = require('express');
const path = require('path');
const fs = require('fs');
const app  = express(); 
const puerto = 3002;// esto esta solicitando lo que vale el puerto osea el port = 3006; 





app.set('view engine','ejs');//esto obtiene la ruta de los html
app.use(express.static(path.join(__dirname,'public')));// esto obtiene la ruta y muestra otros archivos como los css y los js 
app.set('views',path.join(__dirname,'views'));// esto reneriza los htmls
app.use(express.json());// esto es importante para que funcione correcta mente


app.get('/',(rep,res)=>{ 
    res.render('index')
});




// ngrok http 3000 --request-header-add "ngrok-skip-browser-warning: true"
// esto ejecuta el servidor en el puerto ############## 
app.listen(puerto,()=>{
    console.log('server funcionando (*v*)--b');
    console.log("el puerto en (⌐■_■)--σ",puerto,'(⌘)')
    console.log("escrivir en el cmd  (⌐■_■)--σ",` ngrok http`,puerto, `--request-header-add "ngrok-skip-browser-warning: true"`,'(⌘)')
});
//#####################################################