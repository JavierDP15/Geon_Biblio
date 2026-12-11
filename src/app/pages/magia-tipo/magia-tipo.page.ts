import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { SalirComponent } from 'src/app/components/salir/salir.component';
import { AyudaComponent } from 'src/app/components/ayuda/ayuda.component';
import { MusicaComponent } from 'src/app/components/musica/musica.component';
import { ActivatedRoute } from '@angular/router';
import { BibliotecaService, Entrada } from 'src/app/services/biblioteca/biblioteca.service';
import { MusicaService } from 'src/app/services/musica/musica.service';

@Component({
  selector: 'app-magia-tipo',
  templateUrl: './magia-tipo.page.html',
  styleUrls: ['./magia-tipo.page.scss'],
  standalone: true,
  imports: [
    IonContent
    , IonHeader
    , IonTitle
    , IonToolbar
    , CommonModule
    , FormsModule
    , AtrasComponent
    , SalirComponent
    , AyudaComponent
    , MusicaComponent
  ]
})
export class MagiaTipoPage implements OnInit {
  @ViewChild('cuerpo') cuerpo!: ElementRef<HTMLDivElement>;

  tipo: string = '';

  entrada: Entrada | null = null;

  paginas: string[] = [];
  paginaActual = 0;
  animacionPagina = '';
  cambiandoPagina = false;

  constructor(
    private route: ActivatedRoute
    , private bibliotecaService: BibliotecaService
    , private musicaService: MusicaService
  ) { }

  async ngOnInit() {
    this.tipo = this.route.snapshot.paramMap.get('tipo') || '';
    this.entrada = await this.bibliotecaService.getPorId(this.tipo) || null;
    if (this.entrada) this.paginarTexto(this.entrada?.descripcion);
    
  }

  ionViewWillEnter() {
    this.musicaService.play('musica-magia');
  }

  paginarTexto(texto: string) {
    this.paginas = texto.split('|||').map(p => p.trim());
    this.paginaActual = 0;
  }

  siguientePagina() {
    this.cambiarPagina(1);
  }

  anteriorPagina() {
    this.cambiarPagina(-1);
  }

  cambiarPagina(direccion: number) {

    const nuevaPagina = this.paginaActual + direccion;

    if (
        this.cambiandoPagina ||
        nuevaPagina < 0 ||
        nuevaPagina >= this.paginas.length
    ) {
        return;
    }

    this.cambiandoPagina = true;

    this.animacionPagina = direccion === 1
        ? 'salir-izquierda'
        : 'salir-derecha';

    setTimeout(() => {

        this.paginaActual = nuevaPagina;
        this.cuerpo.nativeElement.scrollTop = 0;

        this.animacionPagina = direccion === 1
            ? 'entrar-derecha'
            : 'entrar-izquierda';

        setTimeout(() => {
            this.animacionPagina = '';
            this.cambiandoPagina = false;
        }, 250);

    }, 250);
  }
}
