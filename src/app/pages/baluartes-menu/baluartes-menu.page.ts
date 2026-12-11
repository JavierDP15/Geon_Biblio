import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { SalirComponent } from 'src/app/components/salir/salir.component';
import { AyudaComponent } from 'src/app/components/ayuda/ayuda.component';
import { MusicaComponent } from 'src/app/components/musica/musica.component';
import { MusicaService } from 'src/app/services/musica/musica.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-baluartes-menu',
  templateUrl: './baluartes-menu.page.html',
  styleUrls: ['./baluartes-menu.page.scss'],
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
export class BaluartesMenuPage implements OnInit {
  @ViewChild('video') video!: ElementRef<HTMLVideoElement>;

  entrando = false;

  constructor(
    private musicaService: MusicaService
    , private router: Router
  ) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.video.nativeElement.currentTime = 0;
    this.entrando = false;
  }

  irA(destino: string) {
    this.musicaService.reproducirSonido('assets/audios/sonido_boton_baluartes.mp3');
    this.entrando = true;
    this.video.nativeElement.play();
    setTimeout(() => {
      this.router.navigate(['/baluartes/', destino]);
    }, 5000);
  }

}
