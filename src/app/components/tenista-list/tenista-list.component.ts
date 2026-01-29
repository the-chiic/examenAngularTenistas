import { Component, OnInit} from '@angular/core';
import { TenistaService, Tenista } from 'src/app/services/tenista.service';

@Component({
  selector: 'app-tenista-list',
  templateUrl: './tenista-list.component.html',
  styleUrls: ['./tenista-list.component.css']
})
export class TenistaListComponent implements OnInit{

  tenistas: Tenista[]=[];

  id: number=0;
  nombre: string="";
  nacionalidad: string="";
  numeroGrandSlams: number=0;
  peso: number=0;
  altura: number=0;
  golpeDominante: string="";
  tenistasSinSlams: Tenista[]=[];
  tenistaAlto?: Tenista;
  tenistaMasGrandSlams?: Tenista;

  editMode=false;
  editId: number | null=null;
  editSinSlams=false;

  constructor(private tenistaService: TenistaService){}

  ngOnInit(): void {
    this.tenistas=this.tenistaService.obtenerTenistas();
    this.calcularEstadisticas();
  }

  guardarTenistas(){
    if(this.editMode && this.editId!=null){
      this.tenistaService.actualizarTenista({
        id: this.editId,
        nombre: this.nombre,
        nacionalidad: this.nacionalidad,
        numeroGrandSlams: this.numeroGrandSlams,
        peso: this.peso,
        altura: this.altura,
        golpeDominante: this.golpeDominante
      });
      this.editMode=false;
      this.editId=null;
    }else{
      this.tenistaService.anadirTenista(this.nombre, this.nacionalidad, this.numeroGrandSlams, this.peso, this.altura, this.golpeDominante);
    }
    this.tenistas=this.tenistaService.obtenerTenistas();
    this.resetForm();
    this.calcularEstadisticas();
  }

  eliminarTenistas(id: number){
    this.tenistaService.eliminarTenista(id);
    this.tenistas=this.tenistaService.obtenerTenistas();
    this.calcularEstadisticas();
  }

  editarTenistas(tenista: Tenista){
    this.editMode=true;
    this.editId=tenista.id;
    this.nombre=tenista.nombre;
    this.nacionalidad=tenista.nacionalidad;
    this.numeroGrandSlams=tenista.numeroGrandSlams;
    this.peso=tenista.peso;
    this.altura=tenista.altura;
    this.golpeDominante=tenista.golpeDominante;
    this.calcularEstadisticas();
  }

  resetForm(){
    this.nombre="";
    this.nacionalidad="";
    this.numeroGrandSlams=0;
    this.peso=0;
    this.altura=0;
    this.golpeDominante="";
  }

  mostrarTenistasSinSlams(){
    this.tenistasSinSlams=this.tenistaService.tenistasSinSlams();
    this.editSinSlams=true;
    this.calcularEstadisticas();
  }

  calcularEstadisticas(){
    this.tenistaAlto=this.tenistas.reduce((max, tenista) => 
      tenista.altura>max.altura ? tenista:max
    );

    this.tenistaMasGrandSlams=this.tenistas.reduce((max, tenista) => 
      tenista.numeroGrandSlams>max.numeroGrandSlams ? tenista:max
    );
  }

}
