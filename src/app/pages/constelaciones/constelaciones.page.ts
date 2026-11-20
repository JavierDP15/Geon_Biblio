import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { MusicaComponent } from 'src/app/components/musica/musica.component';
import { AtrasComponent } from 'src/app/components/atras/atras.component';
import { AyudaComponent } from 'src/app/components/ayuda/ayuda.component';
import { GeonesService } from 'src/app/services/geones/geones.service';
import { MusicaService } from 'src/app/services/musica/musica.service';
import { Router } from '@angular/router';
import { SalirComponent } from 'src/app/components/salir/salir.component';

@Component({
  selector: 'app-constelaciones',
  templateUrl: './constelaciones.page.html',
  styleUrls: ['./constelaciones.page.scss'],
  standalone: true,
  imports: [
      IonContent
    , IonHeader
    , IonTitle
    , IonToolbar
    , CommonModule
    , FormsModule
    , MusicaComponent
    , AtrasComponent
    , AyudaComponent
    , SalirComponent
  ]
})
export class ConstelacionesPage implements OnInit {
  isAnimating = false;

  mostrarAbacu = false;
  pasoAbacu = 0;
  ocultarSVGAbacu = true;
  private lineasAbacu = 4;

  mostrarVirnut = false;
  pasoVirnut = 0;
  ocultarSVGVirnut = true;
  private lineasVirnut = 6;

  mostrarCaal = false;
  pasoCaal = 0;
  ocultarSVGCaal = true;
  private lineasCaal = 5;

  mostrarDyshiba = false;
  pasoDyshiba = 0;
  ocultarSVGDyshiba = true;
  private lineasDyshiba = 8;

  mostrarUpsilon = false;
  pasoUpsilon = 0;
  ocultarSVGUpsilon = true;
  private lineasUpsilon = 5;

  mostrarAbadon = false;
  pasoAbadon = 0;
  ocultarSVGAbadon = true;
  private lineasAbadon = 6;

  mostrarAnima = false;
  pasoAnima = 0;
  ocultarSVGAnima = true;
  private lineasAnima = 5;

  mostrarBardan = false;
  pasoBardan = 0;
  ocultarSVGBardan = true;
  private lineasBardan = 6;

  mostrarMahra = false;
  pasoMahra = 0;
  ocultarSVGMahra = true;
  private lineasMahra = 5;

  mostrarSahannagrupta = false;
  pasoSahannagrupta = 0;
  ocultarSVGSahannagrupta = true;
  private lineasSahannagrupta = 2;

  mostrarAkraemundis = false;
  pasoAkraemundis = 0;
  ocultarSVGAkraemundis = true;
  private lineasAkraemundis = 5;

  mostrarLekto = false;
  pasoLekto = 0;
  ocultarSVGLekto = true;
  private lineasLekto = 6;

  mostrarKazna = false;
  pasoKazna = 0;
  ocultarSVGKazna = true;
  private lineasKazna = 5;

  constructor(
      private geonesService: GeonesService
    , private musicaService: MusicaService
    , private router: Router
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.musicaService.play('caves-of-dawn');
    // this.geonesService.resetDescubierto('abacu');
    // this.geonesService.resetDescubierto('virnut');
    // this.geonesService.resetDescubierto('caal');
    // this.geonesService.resetDescubierto('dyshiba');
    // this.geonesService.resetDescubierto('upsilon');
    // this.geonesService.resetDescubierto('abadon');
    // this.geonesService.resetDescubierto('anima');
    // this.geonesService.resetDescubierto('bardan');
    // this.geonesService.resetDescubierto('mahra');
    // this.geonesService.resetDescubierto('shannagrupta');
    // this.geonesService.resetDescubierto('akraemundis');
    // this.geonesService.resetDescubierto('lekto');
    // this.geonesService.resetDescubierto('kazna');

    if (this.geonesService.getDescubierto('abacu')) {
      this.mostrarAbacu = true;
      this.ocultarSVGAbacu = true;
    }

    if (this.geonesService.getDescubierto('virnut')) {
      this.mostrarVirnut = true;
      this.ocultarSVGVirnut = true;
    }

    if (this.geonesService.getDescubierto('caal')) {
      this.mostrarCaal = true;
      this.ocultarSVGCaal = true;
    }

    if (this.geonesService.getDescubierto('dyshiba')) {
      this.mostrarDyshiba = true;
      this.ocultarSVGDyshiba = true;
    }

    if (this.geonesService.getDescubierto('upsilon')) {
      this.mostrarUpsilon = true;
      this.ocultarSVGUpsilon = true;
    }

    if (this.geonesService.getDescubierto('abadon')) {
      this.mostrarAbadon = true;
      this.ocultarSVGAbadon = true;
    }

    if (this.geonesService.getDescubierto('anima')) {
      this.mostrarAnima = true;
      this.ocultarSVGAnima = true;
    }

    if (this.geonesService.getDescubierto('bardan')) {
      this.mostrarBardan = true;
      this.ocultarSVGBardan = true;
    }

    if (this.geonesService.getDescubierto('mahra')) {
      this.mostrarMahra = true;
      this.ocultarSVGMahra = true;
    }

    if (this.geonesService.getDescubierto('sahannagrupta')) {
      this.mostrarSahannagrupta = true;
      this.ocultarSVGSahannagrupta = true;
    }

    if (this.geonesService.getDescubierto('akraemundis')) {
      this.mostrarAkraemundis = true;
      this.ocultarSVGAkraemundis = true;
    }

    if (this.geonesService.getDescubierto('lekto')) {
      this.mostrarLekto = true;
      this.ocultarSVGLekto = true;
    }
    
    if (this.geonesService.getDescubierto('kazna')) {
      this.mostrarKazna = true;
      this.ocultarSVGKazna = true;
    }
  }

  irA(geonSeleccionado: string) {
    this.router.navigate(['/entrada-geon', geonSeleccionado]);
  }

  abacu() {
    if (this.isAnimating) return;
    
    if (!this.mostrarAbacu) {
      this.isAnimating = true;
      this.ocultarSVGAbacu = !this.ocultarSVGAbacu;
      for (let i = 0; i < this.lineasAbacu; i++) {
        setTimeout(() => {
          this.pasoAbacu++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarAbacu = !this.mostrarAbacu
        this.geonesService.setDescubierto('abacu', true);
        this.isAnimating = false;
      }, 500 * this.lineasAbacu);
    }
  }

  virnut() {
    if (this.isAnimating) return;
    
    if (!this.mostrarVirnut) {
      this.isAnimating = true;
      this.ocultarSVGVirnut = !this.ocultarSVGVirnut;
      for (let i = 0; i < this.lineasVirnut; i++) {
        setTimeout(() => {
          this.pasoVirnut++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarVirnut = !this.mostrarVirnut
        this.geonesService.setDescubierto('virnut', true);
        this.isAnimating = false;
      }, 500 * this.lineasVirnut);
    }
  }

  caal() {
    if (this.isAnimating) return;
    
    if (!this.mostrarCaal) {
      this.isAnimating = true;
      this.ocultarSVGCaal = !this.ocultarSVGCaal;
      for (let i = 0; i < this.lineasCaal; i++) {
        setTimeout(() => {
          this.pasoCaal++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarCaal = !this.mostrarCaal
        this.geonesService.setDescubierto('caal', true);
        this.isAnimating = false;
      }, 600 * this.lineasCaal);
    }
  }

  dyshiba() {
    if (this.isAnimating) return;
    
    if (!this.mostrarDyshiba) {
      this.isAnimating = true;
      this.ocultarSVGDyshiba = !this.ocultarSVGDyshiba;
      for (let i = 0; i < this.lineasDyshiba; i++) {
        setTimeout(() => {
          this.pasoDyshiba++;
        }, i * 400);
      }
      setTimeout(() => {
        this.mostrarDyshiba = !this.mostrarDyshiba
        this.geonesService.setDescubierto('dyshiba', true);
        this.isAnimating = false;
      }, 400 * this.lineasDyshiba);
    }
  }

  upsilon() {
    if (this.isAnimating) return;
    
    if (!this.mostrarUpsilon) {
      this.isAnimating = true;
      this.ocultarSVGUpsilon = !this.ocultarSVGUpsilon;
      for (let i = 0; i < this.lineasUpsilon; i++) {
        setTimeout(() => {
          this.pasoUpsilon++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarUpsilon = !this.mostrarUpsilon
        this.geonesService.setDescubierto('upsilon', true);
        this.isAnimating = false;
      }, 500 * this.lineasUpsilon);
    }
  }

  abadon() {
    if (this.isAnimating) return;
    
    if (!this.mostrarAbadon) {
      this.isAnimating = true;
      this.ocultarSVGAbadon = !this.ocultarSVGAbadon;
      for (let i = 0; i < this.lineasAbadon; i++) {
        setTimeout(() => {
          this.pasoAbadon++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarAbadon = !this.mostrarAbadon
        this.geonesService.setDescubierto('abadon', true);
        this.isAnimating = false;
      }, 250 * this.lineasAbadon);
    }
  }

  anima() {
    if (this.isAnimating) return;
    
    if (!this.mostrarAnima) {
      this.isAnimating = true;
      this.ocultarSVGAnima = !this.ocultarSVGAnima;
      for (let i = 0; i < this.lineasAnima; i++) {
        setTimeout(() => {
          this.pasoAnima++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarAnima = !this.mostrarAnima
        this.geonesService.setDescubierto('anima', true);
        this.isAnimating = false;
      }, 500 * this.lineasAnima);
    }
  }

  bardan() {
    if (this.isAnimating) return;
    
    if (!this.mostrarBardan) {
      this.isAnimating = true;
      this.ocultarSVGBardan = !this.ocultarSVGBardan;
      for (let i = 0; i < this.lineasBardan; i++) {
        setTimeout(() => {
          this.pasoBardan++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarBardan = !this.mostrarBardan
        this.geonesService.setDescubierto('bardan', true);
        this.isAnimating = false;
      }, 500 * this.lineasBardan);
    }
  }

  mahra() {
    if (this.isAnimating) return;
    
    if (!this.mostrarMahra) {
      this.isAnimating = true;
      this.ocultarSVGMahra = !this.ocultarSVGMahra;
      for (let i = 0; i < this.lineasMahra; i++) {
        setTimeout(() => {
          this.pasoMahra++;
        }, i * 550);
      }
      setTimeout(() => {
        this.mostrarMahra = !this.mostrarMahra
        this.geonesService.setDescubierto('mahra', true);
        this.isAnimating = false;
      }, 550 * this.lineasMahra);
    }
  }

  sahannagrupta() {
    if (this.isAnimating) return;
    
    if (!this.mostrarSahannagrupta) {
      this.isAnimating = true;
      this.ocultarSVGSahannagrupta = !this.ocultarSVGSahannagrupta;
      for (let i = 0; i < this.lineasSahannagrupta; i++) {
        setTimeout(() => {
          this.pasoSahannagrupta++;
        }, i * 550);
      }
      setTimeout(() => {
        this.mostrarSahannagrupta = !this.mostrarSahannagrupta
        this.geonesService.setDescubierto('sahannagrupta', true);
        this.isAnimating = false;
      }, 550 * this.lineasSahannagrupta);
    }
  }

  akraemundis() {
    if (this.isAnimating) return;
    
    if (!this.mostrarAkraemundis) {
      this.isAnimating = true;
      this.ocultarSVGAkraemundis = !this.ocultarSVGAkraemundis;
      for (let i = 0; i < this.lineasAkraemundis; i++) {
        setTimeout(() => {
          this.pasoAkraemundis++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarAkraemundis = !this.mostrarAkraemundis
        this.geonesService.setDescubierto('akraemundis', true);
        this.isAnimating = false;
      }, 500 * this.lineasAkraemundis);
    }
  }

  lekto() {
    if (this.isAnimating) return;
    
    if (!this.mostrarLekto) {
      this.isAnimating = true;
      this.ocultarSVGLekto = !this.ocultarSVGLekto;
      for (let i = 0; i < this.lineasLekto; i++) {
        setTimeout(() => {
          this.pasoLekto++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarLekto = !this.mostrarLekto
        this.geonesService.setDescubierto('lekto', true);
        this.isAnimating = false;
      }, 500 * this.lineasLekto);
    }
  }

  kazna() {
    if (this.isAnimating) return;
    
    if (!this.mostrarKazna) {
      this.isAnimating = true;
      this.ocultarSVGKazna = !this.ocultarSVGKazna;
      for (let i = 0; i < this.lineasKazna; i++) {
        setTimeout(() => {
          this.pasoKazna++;
        }, i * 500);
      }
      setTimeout(() => {
        this.mostrarKazna = !this.mostrarKazna
        this.geonesService.setDescubierto('kazna', true);
        this.geonesService.getDescubierto('kazna');
        this.isAnimating = false;
      }, 500 * this.lineasKazna);
    }
  }
}
