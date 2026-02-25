/**
DICCIONARIO RA1
MINIMO 5 PALABRAS POR LETRA
*/

const datosRA1 = [

/* ========= A ========= */

{termino:"API",definicion:"Interfaz de programación.",relacion:"Usada en REST.",ejemplo:"API de clima.",categoria:"Fundamentos"},

{termino:"AJAX",definicion:"Comunicación web asincrónica.",relacion:"Usa HTTP.",ejemplo:"Actualizar página sin recargar.",categoria:"Tecnologia"},

{termino:"Aplicacion Web",definicion:"Programa accesible por navegador.",relacion:"Usa servicios web.",ejemplo:"Gmail.",categoria:"Fundamentos"},

{termino:"Autenticacion",definicion:"Proceso de verificación.",relacion:"Seguridad.",ejemplo:"Login.",categoria:"Seguridad"},

{termino:"Arquitectura Web",definicion:"Diseño de sistemas web.",relacion:"Incluye REST.",ejemplo:"Sistema web.",categoria:"Arquitectura"},



/* ========= B ========= */

{termino:"Backend",definicion:"Parte del servidor.",relacion:"Procesa datos.",ejemplo:"Servidor.",categoria:"Fundamentos"},

{termino:"Base de Datos",definicion:"Almacena información.",relacion:"Usada por APIs.",ejemplo:"MySQL.",categoria:"Datos"},

{termino:"Browser",definicion:"Programa para navegar.",relacion:"Cliente.",ejemplo:"Chrome.",categoria:"Fundamentos"},

{termino:"Bitrate",definicion:"Velocidad de datos.",relacion:"Internet.",ejemplo:"Streaming.",categoria:"Redes"},

{termino:"Backup",definicion:"Copia de seguridad.",relacion:"Protección.",ejemplo:"Guardar datos.",categoria:"Seguridad"},



/* ========= C ========= */

{termino:"Cliente",definicion:"Solicita servicios.",relacion:"Servidor.",ejemplo:"Navegador.",categoria:"Fundamentos"},

{termino:"Cloud",definicion:"Servicios en internet.",relacion:"Hosting.",ejemplo:"Google Cloud.",categoria:"Tecnologia"},

{termino:"Cookie",definicion:"Datos guardados.",relacion:"Sesion.",ejemplo:"Login.",categoria:"Datos"},

{termino:"Codigo HTTP",definicion:"Respuesta servidor.",relacion:"HTTP.",ejemplo:"404.",categoria:"Protocolos"},

{termino:"Cache",definicion:"Memoria temporal.",relacion:"Velocidad.",ejemplo:"Navegador.",categoria:"Tecnologia"},



/* ========= D ========= */

{termino:"Dominio",definicion:"Nombre web.",relacion:"URL.",ejemplo:"google.com.",categoria:"Web"},

{termino:"DNS",definicion:"Traduce nombres.",relacion:"Internet.",ejemplo:"Servidor DNS.",categoria:"Redes"},

{termino:"Datos",definicion:"Información digital.",relacion:"JSON.",ejemplo:"Usuarios.",categoria:"Datos"},

{termino:"Descarga",definicion:"Bajar archivos.",relacion:"Internet.",ejemplo:"PDF.",categoria:"Web"},

{termino:"Direccion IP",definicion:"Identificador red.",relacion:"Internet.",ejemplo:"192.168.",categoria:"Redes"},



/* ========= E ========= */

{termino:"Endpoint",definicion:"Punto de acceso API.",relacion:"REST.",ejemplo:"/usuarios.",categoria:"Protocolos"},

{termino:"Encriptacion",definicion:"Proteccion datos.",relacion:"HTTPS.",ejemplo:"SSL.",categoria:"Seguridad"},

{termino:"Error 404",definicion:"Pagina no encontrada.",relacion:"HTTP.",ejemplo:"Link roto.",categoria:"Protocolos"},

{termino:"Error 500",definicion:"Error servidor.",relacion:"HTTP.",ejemplo:"Servidor caido.",categoria:"Protocolos"},

{termino:"Escalabilidad",definicion:"Crecimiento sistema.",relacion:"Cloud.",ejemplo:"Mas usuarios.",categoria:"Arquitectura"},



/* ========= F ========= */

{termino:"Frontend",definicion:"Parte visual.",relacion:"HTML.",ejemplo:"Pagina web.",categoria:"Fundamentos"},

{termino:"Firewall",definicion:"Proteccion red.",relacion:"Seguridad.",ejemplo:"Bloquear ataques.",categoria:"Seguridad"},

{termino:"FTP",definicion:"Transferencia archivos.",relacion:"Red.",ejemplo:"Subir web.",categoria:"Protocolos"},

{termino:"Framework",definicion:"Base desarrollo.",relacion:"Programacion.",ejemplo:"Django.",categoria:"Tecnologia"},

{termino:"Formulario",definicion:"Entrada datos.",relacion:"POST.",ejemplo:"Registro.",categoria:"Web"},



/* ========= G ========= */

{termino:"GET",definicion:"Metodo HTTP.",relacion:"REST.",ejemplo:"Consultar.",categoria:"Protocolos"},

{termino:"Git",definicion:"Control versiones.",relacion:"Codigo.",ejemplo:"Repositorio.",categoria:"Tecnologia"},

{termino:"Gateway",definicion:"Puerta red.",relacion:"Router.",ejemplo:"Internet.",categoria:"Redes"},

{termino:"Google API",definicion:"Servicios Google.",relacion:"REST.",ejemplo:"Maps.",categoria:"Servicios"},

{termino:"Grafico Web",definicion:"Imagen web.",relacion:"HTML.",ejemplo:"PNG.",categoria:"Web"},



/* ========= H ========= */

{termino:"HTTP",definicion:"Protocolo web.",relacion:"REST.",ejemplo:"http.",categoria:"Protocolos"},

{termino:"HTTPS",definicion:"HTTP seguro.",relacion:"SSL.",ejemplo:"https.",categoria:"Protocolos"},

{termino:"Hosting",definicion:"Servidor web.",relacion:"Sitio.",ejemplo:"Servidor.",categoria:"Web"},

{termino:"HTML",definicion:"Lenguaje web.",relacion:"Frontend.",ejemplo:"Pagina.",categoria:"Web"},

{termino:"Header HTTP",definicion:"Informacion HTTP.",relacion:"HTTP.",ejemplo:"User-agent.",categoria:"Protocolos"},



/* ========= I ========= */

{termino:"Internet",definicion:"Red mundial.",relacion:"Web.",ejemplo:"Online.",categoria:"Redes"},

{termino:"IP",definicion:"Direccion red.",relacion:"Internet.",ejemplo:"192.",categoria:"Redes"},

{termino:"Integracion",definicion:"Union sistemas.",relacion:"Servicios.",ejemplo:"API.",categoria:"Arquitectura"},

{termino:"Interfaz",definicion:"Conexion sistemas.",relacion:"API.",ejemplo:"Software.",categoria:"Fundamentos"},

{termino:"Indice Web",definicion:"Lista paginas.",relacion:"Buscador.",ejemplo:"Google.",categoria:"Web"},



/* ========= J ========= */

{termino:"JSON",definicion:"Formato datos.",relacion:"REST.",ejemplo:"Clave valor.",categoria:"Datos"},

{termino:"JavaScript",definicion:"Lenguaje web.",relacion:"Frontend.",ejemplo:"Script.",categoria:"Tecnologia"},

{termino:"JWT",definicion:"Token seguridad.",relacion:"Auth.",ejemplo:"Login.",categoria:"Seguridad"},

{termino:"Job Server",definicion:"Tarea servidor.",relacion:"Backend.",ejemplo:"Proceso.",categoria:"Arquitectura"},

{termino:"Join Datos",definicion:"Unir tablas.",relacion:"BD.",ejemplo:"SQL.",categoria:"Datos"},



/* ========= R ========= */

{termino:"REST",definicion:"Arquitectura web.",relacion:"HTTP.",ejemplo:"API.",categoria:"Protocolos"},

{termino:"Router",definicion:"Conexion red.",relacion:"Internet.",ejemplo:"WiFi.",categoria:"Redes"},

{termino:"Request",definicion:"Peticion cliente.",relacion:"HTTP.",ejemplo:"GET.",categoria:"Protocolos"},

{termino:"Response",definicion:"Respuesta servidor.",relacion:"HTTP.",ejemplo:"200.",categoria:"Protocolos"},

{termino:"Repositorio",definicion:"Codigo guardado.",relacion:"Git.",ejemplo:"Proyecto.",categoria:"Tecnologia"},



/* ========= S ========= */

{termino:"SOAP",definicion:"Protocolo XML.",relacion:"Servicios.",ejemplo:"Banco.",categoria:"Protocolos"},

{termino:"Servidor",definicion:"Ofrece servicios.",relacion:"Cliente.",ejemplo:"Web.",categoria:"Fundamentos"},

{termino:"SSL",definicion:"Seguridad web.",relacion:"HTTPS.",ejemplo:"Certificado.",categoria:"Seguridad"},

{termino:"Sesion",definicion:"Conexion usuario.",relacion:"Login.",ejemplo:"Cookie.",categoria:"Seguridad"},

{termino:"SOA",definicion:"Arquitectura servicios.",relacion:"SOAP.",ejemplo:"Empresa.",categoria:"Arquitectura"},



/* ========= W ========= */

{termino:"Web",definicion:"Paginas internet.",relacion:"HTTP.",ejemplo:"Sitio.",categoria:"Fundamentos"},

{termino:"WSDL",definicion:"Contrato SOAP.",relacion:"SOAP.",ejemplo:"Archivo.",categoria:"Protocolos"},

{termino:"Web Service",definicion:"Servicio web.",relacion:"SOAP.",ejemplo:"API.",categoria:"Fundamentos"},

{termino:"WiFi",definicion:"Conexion red.",relacion:"Internet.",ejemplo:"Router.",categoria:"Redes"},

{termino:"WWW",definicion:"World Wide Web.",relacion:"Internet.",ejemplo:"Web.",categoria:"Fundamentos"},



/* ========= X ========= */

{termino:"XML",definicion:"Lenguaje etiquetas.",relacion:"SOAP.",ejemplo:"Datos.",categoria:"Datos"},

{termino:"XSD",definicion:"Esquema XML.",relacion:"XML.",ejemplo:"Validar.",categoria:"Datos"},

{termino:"XPath",definicion:"Buscar XML.",relacion:"XML.",ejemplo:"Nodo.",categoria:"Datos"},

{termino:"XQuery",definicion:"Consulta XML.",relacion:"XML.",ejemplo:"Busqueda.",categoria:"Datos"},

{termino:"XML Parser",definicion:"Lee XML.",relacion:"XML.",ejemplo:"Programa.",categoria:"Datos"}

];



/* FUNCIONES */

const contenedor=document.getElementById("contenedor-glosario");
const buscador=document.getElementById("buscador");
const botones=document.querySelectorAll(".letra");



function renderizar(lista){

contenedor.innerHTML="";

lista.forEach(item=>{

let tarjeta=document.createElement("div");

tarjeta.className="tarjeta";

tarjeta.innerHTML=`

<h3>${item.termino}</h3>

<p>${item.definicion}</p>

`;

contenedor.appendChild(tarjeta);

});

}



buscador.addEventListener("input",function(){

let texto=buscador.value.toLowerCase();

let resultados=datosRA1.filter(item=>

item.termino.toLowerCase().includes(texto)

);

renderizar(resultados);

});



botones.forEach(boton=>{

boton.addEventListener("click",function(){

let letra=boton.textContent;

let resultados=datosRA1.filter(item=>

item.termino.startsWith(letra)

);

renderizar(resultados);

});

});



renderizar(datosRA1);