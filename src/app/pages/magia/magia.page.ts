import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { AyudaComponent } from 'src/app/components/ayuda/ayuda.component';
import { MusicaComponent } from 'src/app/components/musica/musica.component';
import { MusicaService } from 'src/app/services/musica/musica.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-magia',
  templateUrl: './magia.page.html',
  styleUrls: ['./magia.page.scss'],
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
export class MagiaPage implements OnInit {
  mostrarGei = false;
  mostrarMentus = false;
  mostrarEquilibrium = false;
  mostrarAstral = false;
  mostrarLunar = false;
  mostrarNatural = false;

  constructor(
    private musicaService: MusicaService
    , private router: Router
  ) { }

  ngOnInit() {
    for (let i = 1; i <= 6; i++) {
      setTimeout (() => {
        switch (i) {
          case 1:
            this.mostrarGei = true;
            break;
          case 2:
            this.mostrarMentus = true;
            break;
          case 3:
            this.mostrarEquilibrium = true;
            break;
          case 4:
            this.mostrarAstral = true;
            break;
          case 5:
            this.mostrarLunar = true;
            break;
          case 6:
            this.mostrarNatural = true;
            break;
        }
      }, i * 1200);
    }
  }

  irA(tipo: string) {
    this.router.navigate(['/magia', tipo]);
  }

  ionViewWillEnter() {
    this.musicaService.play('musica-magia');
  }

  comprobarVideo(video: HTMLVideoElement) {
    if (!this.musicaService.getSilenciado()) {
      video.volume = this.musicaService.getVolumenGlobal() / 1.2;
      return
    } else {
      video.muted = true;
    }
  }

}
