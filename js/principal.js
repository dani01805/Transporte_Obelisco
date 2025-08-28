import Cl_pasajero from "./Cl_pasajero.js";
import Cl_transporte from "./Cl_transporte.js";

let pasajero1 = new Cl_pasajero("Miguel",1);
let pasajero2 = new Cl_pasajero("Ana",2);
let pasajero3 = new Cl_pasajero("Mery",1);
let pasajero4 = new Cl_pasajero("Pedro",2);
  let ruta = new Cl_transporte();
  ruta.procesarPasajero(pasajero1);
  ruta.procesarPasajero(pasajero2);
  ruta.procesarPasajero(pasajero3);
  ruta.procesarPasajero(pasajero4);

let salida= document.getElementById("salida");
let mostrarPasajero = (pasajero) => {
  return `
  <tr>
  <td>${pasajero.nombre}</td>
  <td>${pasajero.tipo}</td>
  <td>${pasajero.pasaje()}</td>
  </tr>
  `
}
salida.innerHTML=`
<table>
<h2>ruta obelisco</h2>
<th>nombre</th>  
<th> tipo de psajero </th> 
<th> precio del pasaje</th>
</tr>
${mostrarPasajero(pasajero1)}
${mostrarPasajero(pasajero2)}
${mostrarPasajero(pasajero3)}
${mostrarPasajero(pasajero4)}
</table>
<br> promedio que pagan los pasajeros:${ruta.promedioPaganPasajero()}
<br> cual es el pasajero mas frecuente: ${ruta.pasajerosMasFrecuente()}
`