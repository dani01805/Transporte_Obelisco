export default class Cl_pasajero{
  constructor(nombre,tipo){
    this.nombre = nombre;
    this.tipo = tipo;
  }
  set nombre(nombre){
    this._nombre = nombre;
  }
  get nombre(){
    return this._nombre;
  }
    set tipo(tipo){
    this._tipo=tipo;
  }
  get tipo(){
    return this._tipo;
  }
   pasaje(){
     if(this.tipo === 2){
       return 500
     } else 
     return 1000
   }
}