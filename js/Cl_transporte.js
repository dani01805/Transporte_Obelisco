export default class Cl_transporte{
  constructor(){
  this.cntPasajeroN =0;
  this.cntPasajeroE = 0;
  this.acMontoTotal = 0;
  this.cntPasajero =0
  }
  procesarPasajero(p){
    this.cntPasajero++;
    if(p.tipo === 2){
      this.cntPasajeroE++;
    } else 
    this.cntPasajeroN++;
    this.acMontoTotal += p.pasaje()
  }
   totalCobrado(){
     return this.acMontoTotal;
   }
   promedioPaganPasajero(){
     return this.acMontoTotal/this.cntPasajero;
   }
   pasajerosMasFrecuente(){
     if(this.cntPasajeroE > this.cntPasajeroN){
       return "pasajero estudiante son mas frecuente "
     } else if(this.cntPasajeroN> this.cntPasajeroE){
       return "pasjeros normales son mas frecuente "
     } else 
     return "estudante y normales son mas frecuente"
   }
  
}