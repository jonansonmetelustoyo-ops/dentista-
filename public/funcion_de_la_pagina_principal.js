window.scrollTo({top: 0,left: 0, behavior: 'smooth' });// esto sube asta el limite que es 0 cero
const comentarios            = document.querySelectorAll(".tarjeta_comentario"); // ESTO APLICA PARA LOS ELEMENTOS seleccionados por su CLASE
const hotrario               = document.getElementById("cuarta_parte");
const tratamientos           = document.getElementById("quinta_parte");
const direccion_del_local    = document.getElementById('direccion_del_local')
//BOTNES DEL MENU  

const   boton_comentarios    = document.getElementById('boton_comentarios');
const   boton_experiencia    = document.getElementById('boton_experiencia');
const   boton_horarios       = document.getElementById('boton_horarios');
const   boton_cirugias       = document.getElementById('boton_cirugias');
const   boton_localizacion   = document.getElementById('boton_localizacion');



//notifcacion 

const carta                  = document.getElementById("carta");
const boton_haceptar         = document.getElementById("boton_haceptar");
const boton_rechazar         = document.getElementById("boton_rechazar");
const notificacion           = document.getElementById('notificacion');


const botones_de_la_carta    = document.querySelectorAll(".botones_de_la_carta");
const textos_de_la_carta     = document.querySelectorAll(".textos_de_la_carta");

//botones de menu
 const botones_del_menu      = document.querySelectorAll(".boton_menu");
     


//TEXTOS

const resumen               = document.getElementById('resumen');

const nombre_de_usuario_1   = document.getElementById('nombre_de_usuario_1');
const nombre_de_usuario_2   = document.getElementById('nombre_de_usuario_2');
const nombre_de_usuario_3   = document.getElementById('nombre_de_usuario_3');
const nombre_de_usuario_4   = document.getElementById('nombre_de_usuario_4');
const nombre_de_usuario_5   = document.getElementById('nombre_de_usuario_5');
const nombre_de_usuario_6   = document.getElementById('nombre_de_usuario_6');
const nombre_de_usuario_7   = document.getElementById('nombre_de_usuario_7');
const nombre_de_usuario_8   = document.getElementById('nombre_de_usuario_8');



const texto1                = document.getElementById('texto1');
const texto2                = document.getElementById('texto2');
const texto3                = document.getElementById('texto3');
const texto4                = document.getElementById('texto4');
const texto5                = document.getElementById('texto5');
const texto6                = document.getElementById('texto6');
const texto7                = document.getElementById('texto7');
const texto8                = document.getElementById('texto8');
const descripcion_detallada = document.getElementById('descripcion_detallada');
const apertura              = document.getElementById('apertura');
const cierre                = document.getElementById('cierre');

const tratmiento_nombre_1   = document.getElementById("tratmiento_nombre_1");
const tratmiento_nombre_2   = document.getElementById("tratmiento_nombre_2");
const tratmiento_nombre_3   = document.getElementById("tratmiento_nombre_3");








// SECCION DE LA DIRECCION DEL LOCAL 
const boton_localizacion_inferior = document.getElementById("boton_localizacion_inferior");
const logo_boton_de_la_seccion_de_la_direccion = document.querySelector("#logo_boton_de_la_seccion_de_la_direccion");
const direccion_texto = document.getElementById("direccion_texto");




//BOTON DE WHATSAPP
const contacto = document.getElementById('contacto');


// consas necesarias que nose para que sirven 
 const teclasActivas = new Set();







/########   AQUI SE COMFIGURA EL CONTENIDO Y ALGUNAS FUNCIONES DE LA PAGINA WEB  ##########/

const destis_comfig =({
  //CONTENIDO VISIBLE / TEXTOS
 resumen:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut cum maiores doloribus reprehenderit odit quia impedit rem accusantium, officiis, reiciendis cupiditate natus magni. Optio esse illum exercitationem officia vero eum.",
 
 reseña1:"resenhas resenha sresenhas resenhas resenhas resenhas ",
 reseña2:"resenhas resenha sresenhas resenhas resenhas resenhas ",
 reseña3:"resenhas resenha sresenhas resenhas resenhas resenhas ",
 reseña4:"resenhas resenha sresenhas resenhas resenhas resenhas ",
 reseña5:"resenhas resenha sresenhas resenhas resenhas resenhas ",
 reseña6:"resenhas resenha sresenhas resenhas resenhas resenhas ",
 reseña7:"resenhas resenha sresenhas resenhas resenhas resenhas ",
 reseña8:"resenhas resenha sresenhas resenhas resenhas resenhas ",



 nombre_de_usuario_1:"nome...",
 nombre_de_usuario_2:"nome...", 
 nombre_de_usuario_3:"nome...",
 nombre_de_usuario_4:"nome...",
 nombre_de_usuario_5:"nome...",
 nombre_de_usuario_6:"nome...",
 nombre_de_usuario_7:"nome...",
 nombre_de_usuario_8:"nome...",

 experiencia:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut cum maiores doloribus reprehenderit odit quia impedit rem accusantium, officiis, reiciendis cupiditate Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut reiciendis cumque ad provident pariatur quibusdam porro esse ullam animi! Optio blanditiis adipisci atque distinctio itaque. Incidunt sequi hic exercitationem. At.Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut reiciendis cumque ad provid.",
 
 horirio_de_apertura:"20:00am 20:00am 20:00am 20:00am 20:00am 20:00am 20:00am",
 horario_de_cierre:"20:00pm 20:00pm 20:00pm 20:00pm 20:00pm 20:00pm 20:00pm",

 nombre_tratamiento_1:"nome",
 nombre_tratamiento_2:"nome",
 nombre_tratamiento_3:"nome",

 mini_descripcion_del_tratamirnto_1:"ainda não tem tratamentos escretos Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut cum maiores doloribus reprehenderit odit quia impedit rem accusantium, officiis, reiciendis cupiditate natus magni.",
 mini_descripcion_del_tratamirnto_2:"ainda não tem tratamentos escretos Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut cum maiores doloribus reprehenderit odit quia impedit rem accusantium, officiis, reiciendis cupiditate natus magni.",
 mini_descripcion_del_tratamirnto_3:"ainda não tem tratamentos escretos Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ut cum maiores doloribus reprehenderit odit quia impedit rem accusantium, officiis, reiciendis cupiditate natus magni.",

 direccion_texto:"Rua/Numero/Cidade/Bairro/Local",
 

       

 //FUNCIONALIDADES  ******
 
 botnes_para_la_localizacion_de_la_clinica :"https://www.google.com/maps/@-22.9081088,-43.188224,14z?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
 musica_play:"si"
//###############




});



/############################################ FIN ##########################################/



const _data = ({
                version:"vercion : 0.0.15",
                cre:"cre : jonanson",
                fetcha:"fecha : 29/12/2026",
                modificable:"destis_comfig , meta_data",
                horas_perdidas:"HORAS_PERDIDAS:  ( 25H + 1h ) ",

             })









//resumen.textContent = destis_comfig.resumen
//
//
//nombre_de_usuario_1.textContent = destis_comfig.nombre_de_usuario_1
//nombre_de_usuario_2.textContent = destis_comfig.nombre_de_usuario_2
//nombre_de_usuario_3.textContent = destis_comfig.nombre_de_usuario_3
//nombre_de_usuario_4.textContent = destis_comfig.nombre_de_usuario_4
//nombre_de_usuario_5.textContent = destis_comfig.nombre_de_usuario_5
//nombre_de_usuario_6.textContent = destis_comfig.nombre_de_usuario_6
//nombre_de_usuario_7.textContent = destis_comfig.nombre_de_usuario_7
//
//
//texto1.textContent = destis_comfig.reseña1
//texto2.textContent = destis_comfig.reseña2
//texto3.textContent = destis_comfig.reseña3
//texto4.textContent = destis_comfig.reseña4
//texto5.textContent = destis_comfig.reseña5
//texto6.textContent = destis_comfig.reseña6
//texto7.textContent = destis_comfig.reseña7
//
//descripcion_detallada.textContent = destis_comfig.experiencia
//apertura.textContent =   destis_comfig.horirio_de_apertura
//cierre.textContent = destis_comfig.horario_de_cierre
//
//tratmiento_nombre_1.textContent = destis_comfig.nombre_tratamiento_1
//tratmiento_nombre_2.textContent = destis_comfig.nombre_tratamiento_2
//tratmiento_nombre_3.textContent = destis_comfig.nombre_tratamiento_3
//
//
//texto_tratamiento_1.textContent = destis_comfig.mini_descripcion_del_tratamirnto_1
//texto_tratamiento_2.textContent = destis_comfig.mini_descripcion_del_tratamirnto_2
//texto_tratamiento_3.textContent = destis_comfig.mini_descripcion_del_tratamirnto_3








boton_haceptar.addEventListener('click',()=>{
      musica(1,0)
      notificacion.style.backgroundColor = "rgb(0,0,0,0)"
      notificacion.style.zIndex = "0"

      carta.style.backgroundColor = "rgb(0,0,0,0)"
      
      botones_de_la_carta.forEach((elemento) => {
        elemento.style.backgroundColor = "rgb(0,0,0,0)"
        elemento.style.color = "rgb(0,0,0,0)"
      }); 
     
      textos_de_la_carta.forEach((elemento) => {
          elemento.style.color = "rgb(0,0,0,0)"
      });
   

});



boton_rechazar.addEventListener('click',()=>{
      musica(1,0)
      notificacion.style.backgroundColor = "rgb(0,0,0,0)"
      notificacion.style.zIndex = "0"

      carta.style.backgroundColor = "rgb(0,0,0,0)"
      
      botones_de_la_carta.forEach((elemento) => {
        elemento.style.backgroundColor = "rgb(0,0,0,0)"
        elemento.style.color = "rgb(0,0,0,0)"
      }); 
     
      textos_de_la_carta.forEach((elemento) => {
          elemento.style.color = "rgb(0,0,0,0)"
      });
   
});




contacto.addEventListener('mouseenter',()=>{
     const musica_de_inicio = new Audio('sonidos/denielcz-immersivecontrol-button-click-sound-463065.mp3')//     
        musica_de_inicio.play().catch(error => {
        console.log("El navegador bloqueó el sonido de esta boton");
        musica_de_inicio.volume = 1.0; // el 1.0 es como decirle que suba asta el 100% porciento del volumen 
    });
    
});





contacto.addEventListener('click',()=>{
     const musica_de_inicio = new Audio('sonidos/universfield-mouse-click-117076.mp3')//     
        musica_de_inicio.play().catch(error => {
        console.log("El navegador bloqueó el sonido de esta boton");
        musica_de_inicio.volume = 1.0; // el 1.0 es como decirle que suba asta el 100% porciento del volumen 
    });
     
   
})



const tem = setInterval(()=>{//ESTO APLICA LAS ANIMACIONES A CADA ELEMENTO CON EL SCROLL
window.addEventListener("scroll", () => {
  console.log("Horizontal:", Math.trunc(window.scrollY) );

    // esto es para la segunda partate
     if (Math.trunc(window.scrollY) >= 500) {
        comentarios.forEach((elemento) => {
        elemento.classList.add('tarjetas_de_los_comentarios');}); 
     }
    //###################################################################################



    // esto es para la cuarta parte  ########################################################
     if (Math.trunc(window.scrollY) >= 1074) {
       hotrario.classList.add('anamcion_de_la_cuarta_parte'); 
     }
    //######################################################################################## 





    // esto es para la quinta parte  ########################################################
     if (Math.trunc(window.scrollY) >= 1074) {
       tratamientos.classList.add('anamcion_de_la_quinta_parte'); 
     }
    //######################################################################################## 



    // esto es para la cesta parte  ########################################################
     if (Math.trunc(window.scrollY) >= 1699) {
       direccion_del_local.classList.add('animacion_de_la_cesta_parte'); 
     }
    //######################################################################################## 




}, { passive: true });

},1000);



 


boton_comentarios.addEventListener("click",()=>{
     window.scrollTo({
       top: 653, //Y
       left: 0,  //X
       behavior: 'smooth' // Usa 'auto' o 'instant' para que sea inmediato
     });

});



boton_experiencia.addEventListener("click",()=>{
     window.scrollTo({
       top: 1074, //Y
       left: 0,  //X
       behavior: 'smooth' // Usa 'auto' o 'instant' para que sea inmediato
     });

});




botones_del_menu.forEach((elemento) => {//sonido de los botones del menu 
  //  console.log(window.innerWidth) 
   if (document.documentElement.clientWidth<=  535) {
          elemento.addEventListener('click',()=>{ // esto es el sonido del a manivela  cuando se presiona el boton
              const musica_de_inicio = new Audio('sonidos/freesound_community-revolver-chamber-spin-ratchet-sound-90521.mp3')//     
              musica_de_inicio.play().catch(error => {
              console.log("El navegador bloqueó el sonido de esta boton");
              musica_de_inicio.volume = 1.0; // el 1.0 es como decirle que suba asta el 100% porciento del volumen 
          });
        });        
   }
   if(document.documentElement.clientWidth>=  536 ){

          elemento.addEventListener('click',()=>{   // esto es el sonido del a manivela cuando se presiona el boton 
              const musica_de_inicio = new Audio('sonidos/freesound_community-revolver-chamber-spin-ratchet-sound-90521.mp3')//     
              musica_de_inicio.play().catch(error => {
              console.log("El navegador bloqueó el sonido de esta boton");
              musica_de_inicio.volume = 1.0; // el 1.0 es como decirle que suba asta el 100% porciento del volumen 
          });
        });      




       elemento.addEventListener('mouseenter',()=>{// esto es el sonido del boton cuando el maose esta por en cima del boton
              const musica_de_inicio = new Audio('sonidos/denielcz-immersivecontrol-button-click-sound-463065.mp3')//     
              musica_de_inicio.play().catch(error => {
              console.log("El navegador bloqueó el sonido de esta boton");
              musica_de_inicio.volume = 1.0; // el 1.0 es como decirle que suba asta el 100% porciento del volumen 
          });
        });    
   }

}); 








boton_horarios.addEventListener("click",()=>{
     window.scrollTo({
       top: 1261, //Y
       left: 0,  //X
       behavior: 'smooth' // Usa 'auto' o 'instant' para que sea inmediato
     });    
});      






boton_cirugias.addEventListener("click",()=>{
     window.scrollTo({
       top: 1777, //Y
       left: 0,  //X
       behavior: 'smooth' // Usa 'auto' o 'instant' para que sea inmediato
     });

});





boton_localizacion.addEventListener("click",()=>{
     window.scrollTo({
       top:  2356, //Y
       left: 0,  //X
       behavior: 'smooth' // Usa 'auto' o 'instant' para que sea inmediato
     });


});



boton_localizacion_inferior.addEventListener("mouseenter",()=>{
   logo_boton_de_la_seccion_de_la_direccion.src = "./logos/localizacion(1).png"
   const musica_de_inicio= new Audio('sonidos/universfield-mouse-click-117076.mp3')//     
   musica_de_inicio.play().catch(error => {
     console.log("El navegador bloqueó el sonido de esta boton");
     musica_de_inicio.volume = 1.0;
   });

});



boton_localizacion_inferior.addEventListener("mouseleave",()=>{
   logo_boton_de_la_seccion_de_la_direccion.src = "./logos/localizacion(2).png"
   const musica_de_inicio= new Audio('sonidos/universfield-mouse-click-117076.mp3')//     
   musica_de_inicio.play().catch(error => {
     console.log("El navegador bloqueó el sonido de esta boton");
     musica_de_inicio.volume = 1.0;
   });
    
});



boton_localizacion_inferior.addEventListener("click",()=>{window.location.href = destis_comfig.botnes_para_la_localizacion_de_la_clinica})

function musica(max,min) { // esta funcion seleciona un de dos musicas aleatoria mente 
     if(destis_comfig.musica_play === "SI" || destis_comfig.musica_play === "si" || destis_comfig.musica_play === "Si"){
           var seleccion_random =  Math.floor(Math.random() * (max - min + 1)) + min;
           var musica_ruta = ["musica/tunetank-starry-chillin-349632.mp3","musica/tunetank-stay-chilled-349637.mp3"];
           const musica_de_inicio = new Audio(musica_ruta[seleccion_random]);//     
           musica_de_inicio.volume= 0.2;
           musica_de_inicio.play().catch(error => {
           console.log("El navegador bloqueó el autoplay. Esperando interacción del usuario.");
      
             // el 0.2 es como decirle que suba asta el 20% porciento del volumen 
           });
      }
}
     
    
function contenido(COMFIG) {  // TODOS LOS TEXTOS SE MODIFICAN CON ESTA FUNCION 
  resumen.textContent                                             = COMFIG.resumen;
  
  
  nombre_de_usuario_1.textContent                                 = COMFIG.nombre_de_usuario_1;
  nombre_de_usuario_2.textContent                                 = COMFIG.nombre_de_usuario_2;
  nombre_de_usuario_3.textContent                                 = COMFIG.nombre_de_usuario_3;
  nombre_de_usuario_4.textContent                                 = COMFIG.nombre_de_usuario_4;
  nombre_de_usuario_5.textContent                                 = COMFIG.nombre_de_usuario_5;
  nombre_de_usuario_6.textContent                                 = COMFIG.nombre_de_usuario_6;
  nombre_de_usuario_7.textContent                                 = COMFIG.nombre_de_usuario_7;
  nombre_de_usuario_8.textContent                                 = COMFIG.nombre_de_usuario_8;  

  
  texto1.textContent                                              = COMFIG.reseña1;
  texto2.textContent                                              = COMFIG.reseña2;
  texto3.textContent                                              = COMFIG.reseña3;
  texto4.textContent                                              = COMFIG.reseña4;
  texto5.textContent                                              = COMFIG.reseña5;
  texto6.textContent                                              = COMFIG.reseña6;
  texto7.textContent                                              = COMFIG.reseña7;
  texto8.textContent                                              = COMFIG.reseña8;
  
  descripcion_detallada.textContent                               = COMFIG.experiencia;
  apertura.textContent                                            = COMFIG.horirio_de_apertura;
  cierre.textContent                                              = COMFIG.horario_de_cierre;
  
  tratmiento_nombre_1.textContent                                 = COMFIG.nombre_tratamiento_1;
  tratmiento_nombre_2.textContent                                 = COMFIG.nombre_tratamiento_2;
  tratmiento_nombre_3.textContent                                 = COMFIG.nombre_tratamiento_3;
  
  
  texto_tratamiento_1.textContent                                 = COMFIG.mini_descripcion_del_tratamirnto_1;
  texto_tratamiento_2.textContent                                 = COMFIG.mini_descripcion_del_tratamirnto_2;
  texto_tratamiento_3.textContent                                 = COMFIG.mini_descripcion_del_tratamirnto_3;


  direccion_texto.textContent                                     = COMFIG.direccion_texto





}contenido(destis_comfig);









const com = ["j+c" , "j+v" ,"j+f","j+h",'j+a']
console.log("comands::",com )//comando de teclado 
  function keey() {
    

     document.addEventListener("keydown", (event) => {
       teclasActivas.add(event.code);
      


       if (teclasActivas.has("KeyJ") && teclasActivas.has("KeyV")) {
        event.preventDefault();
        
        console.log('comander::',_data.version)
        
       }

       if (teclasActivas.has("KeyJ") && teclasActivas.has("KeyC")) {
        event.preventDefault();
        
        console.log('comander::',_data.cre)
        
       }

       if (teclasActivas.has("KeyJ") && teclasActivas.has("KeyF")) {
        event.preventDefault();
        
        console.log('comander::',_data.fetcha)
        
       }

       if (teclasActivas.has("KeyJ") && teclasActivas.has("KeyM")) {
        event.preventDefault();
        
        console.log('comander::',_data.modificable)
        
       }


       if (teclasActivas.has("KeyJ") && teclasActivas.has("KeyH")) {
        event.preventDefault();
        
        console.log('comander::',_data.horas_perdidas)
        
       }


       if (teclasActivas.has("KeyJ") && teclasActivas.has("KeyA")) {
        event.preventDefault();
        destis_comfig.musica_play = "no"
        console.log('comander:: musica_play = ',destis_comfig.musica_play = "no")
        
       }

























     });
     


     document.addEventListener("keyup", (event) => {
       teclasActivas.delete(event.code);
     });



  }keey()

