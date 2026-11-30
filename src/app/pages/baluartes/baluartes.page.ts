import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { AyudaComponent } from 'src/app/components/ayuda/ayuda.component';
import { MusicaComponent } from 'src/app/components/musica/musica.component';
import { Router } from '@angular/router';
import { MusicaService } from 'src/app/services/musica/musica.service';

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
  entrando = false;

  constructor(
    private router: Router
    , private musicaService: MusicaService
  ) { }

  ngOnInit() {
    this.entrando = false;
    console.log(this.ocultarExplorar, this.botonEntrar, this.entrando);
  }

  ionViewWillEnter() {
    this.entrando = false;
    console.log(this.ocultarExplorar, this.botonEntrar, this.entrando);
  }

  explorar() {
    this.ocultarExplorar = true;
    setTimeout(() => {
      this.video.nativeElement.play();
    }, 1000);
  }

  mostrarEntrar() {
    this.botonEntrar = true;
  }

  entrar() {
    this.botonEntrar = false;
    this.entrando = true;
    setTimeout(() => {
      this.router.navigate(['/baluartes/baluartes-menu']);
    }, 2000);
  }
}
