import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { MusicaComponent } from 'src/app/components/musica/musica.component';
import { FerhelesService } from 'src/app/services/ferheles/ferheles.service';
import { MusicaService } from 'src/app/services/musica/musica.service';
import { TutorialService } from 'src/app/services/tutorial/tutorial.service';

@Component({
  selector: 'app-opciones',
  templateUrl: './opciones.page.html',
  styleUrls: ['./opciones.page.scss'],
  standalone: true,
  imports: [
    IonContent
    , IonHeader
    , IonTitle
    , IonToolbar
    , CommonModule
    , FormsModule
    , AtrasComponent
    , MusicaComponent
  ]
})
export class OpcionesPage implements OnInit {
  sistemaAReiniciar = '';
  pidiendoConfirmacion = false;

  constructor(
      private ferhelService: FerhelesService
      , private musicaService: MusicaService
      , private tutorialService: TutorialService
    ) { }

  ngOnInit() { }

  confirmarReinicio(sistema: string) {
    this.musicaService.reproducirSonido('assets/audios/sonido_boton.mp3');
    this.sistemaAReiniciar = sistema;
    this.pidiendoConfirmacion = true;
  }

  async confirmar(valor: boolean) {
    if (valor) {
      switch (this.sistemaAReiniciar) {
        case "el sistema de ferhel":
          await this.ferhelService.resetTodos()
          break;
        case "los tutoriales":
          await this.tutorialService.resetTodos();
          break;
        default:
          console.error('El sistema seleccionado no existe.')
          break;
      }
    }
    this.musicaService.reproducirSonido('assets/audios/sonido_boton.mp3');
    this.sistemaAReiniciar = '';
    this.pidiendoConfirmacion = false;
  }
}
