import { Injectable } from '@angular/core';

export interface Tenista{
  id: number;
  nombre: string;
  nacionalidad: string;
  numeroGrandSlams: number;
  peso: number;
  altura: number;
  golpeDominante: string;
}

@Injectable({
  providedIn: 'root'
})
export class TenistaService {

  constructor() { }

  private tenistas: Tenista[]=[
    {id: 1, nombre: "Alcaraz", nacionalidad: "España", numeroGrandSlams: 4, peso: 78, altura: 178, golpeDominante: "Derecha"},
    {id: 2, nombre: "Nadal", nacionalidad: "España", numeroGrandSlams: 33, peso: 73, altura: 180, golpeDominante: "Revés"},
    {id: 3, nombre: "Federer", nacionalidad: "España", numeroGrandSlams: 25, peso: 85, altura: 184, golpeDominante: "Mate"},
    {id: 4, nombre: "Djokovic", nacionalidad: "Croacia", numeroGrandSlams: 35, peso: 70, altura: 190, golpeDominante: "Saque"}
  ];

  obtenerTenistas(): Tenista[] {
    return this.tenistas;
  }

  anadirTenista(nombre: string, nacionalidad: string, numeroGrandSlams: number, peso: number, altura: number, golpeDominante: string){
    let id=this.tenistas.length;
    id++;
    this.tenistas.push({id,nombre,nacionalidad,numeroGrandSlams,peso,altura,golpeDominante});
  }

  actualizarTenista(tenista: Tenista){
    let id=this.tenistas.findIndex(t => t.id==tenista.id);
    this.tenistas[id]=tenista;
  }

  eliminarTenista(id: number){
    this.tenistas=this.tenistas.filter(t => t.id != id);
  }

  tenistasSinSlams(){
    return this.tenistas.filter(t => t.numeroGrandSlams==0);
  }
}
