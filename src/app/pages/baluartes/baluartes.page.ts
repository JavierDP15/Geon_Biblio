import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { AyudaComponent } from 'src/app/components/ayuda/ayuda.component';
import { MusicaComponent } from 'src/app/components/musica/musica.component';

@Component({
  selector: 'app-baluartes',
  templateUrl: './baluartes.page.html',
  styleUrls: ['./baluartes.page.scss'],
  standalone: true,
  imports: [
    IonContent
    , IonHeader
    , IonTitle
    , IonToolbar
    , CommonModule
    , FormsModule
    , AtrasComponent
    , AyudaComponent
    , MusicaComponent
  ]
})
export class BaluartesPage implements OnInit {
   @ViewChild('video') video!: ElementRef<HTMLVideoElement>;

  ocultarExplorar = false;
  botonEntrar = false;

  constructor() { }

  ngOnInit() {
  }

  explorar() {
    this.ocultarExplorar = true;
    setTimeout(() => {
      this.video.nativeElement.play();
    }, 1000)
  }

  mostrarEntrar() {
    console.log("Mostrando botón entrar.");
    this.botonEntrar = true;
  }

  entrar() {

  }
}
