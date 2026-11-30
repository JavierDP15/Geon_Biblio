import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { SalirComponent } from 'src/app/components/salir/salir.component';
import { AyudaComponent } from 'src/app/components/ayuda/ayuda.component';
import { MusicaComponent } from 'src/app/components/musica/musica.component';

@Component({
  selector: 'app-baluartes-artefactos',
  templateUrl: './baluartes-artefactos.page.html',
  styleUrls: ['./baluartes-artefactos.page.scss'],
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
export class BaluartesArtefactosPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
