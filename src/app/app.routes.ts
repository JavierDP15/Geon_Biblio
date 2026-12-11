import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'intro',
    loadComponent: () => import('./pages/intro/intro.page').then((m) => m.IntroPage),
  },
  {
    path: '',
    redirectTo: 'intro',
    pathMatch: 'full',
  },
  {
    path: 'intro',
    loadComponent: () => import('./pages/intro/intro.page').then( m => m.IntroPage)
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then( m => m.InicioPage)
  },
  {
    path: 'archivo',
    loadComponent: () => import('./pages/archivo/archivo.page').then( m => m.ArchivoPage)
  },
  {
    path: 'geones',
    loadComponent: () => import('./pages/geones/geones.page').then( m => m.GeonesPage)
  },
  {
    path: 'constelaciones',
    loadComponent: () => import('./pages/constelaciones/constelaciones.page').then( m => m.ConstelacionesPage)
  },
  {
    path: 'entrada-geon/:geon',
    loadComponent: () => import('./pages/entrada-geon/entrada-geon.page').then( m => m.EntradaGeonPage)
  },
  {
    path: 'geografia',
    loadComponent: () => import('./pages/geografia/geografia.page').then( m => m.GeografiaPage)
  },
  {
    path: 'geografia/:territorio',
    loadComponent: () => import('./pages/territorio/territorio.page').then( m => m.TerritorioPage)
  },
  {
    path: 'ferhel',
    loadComponent: () => import('./pages/ferhel/ferhel.page').then( m => m.FerhelPage)
  },
  {
    path: 'ferhel/lista-ferhel/:habitat',
    loadComponent: () => import('./pages/lista-ferhel/lista-ferhel.page').then( m => m.ListaFerhelPage)
  },
  {
    path: 'ferhel/observar-ferhel',
    loadComponent: () => import('./pages/observar-ferhel/observar-ferhel.page').then( m => m.ObservarFerhelPage)
  },
  {
    path: 'entrada-ferhel/:ferhel',
    loadComponent: () => import('./pages/entrada-ferhel/entrada-ferhel.page').then( m => m.EntradaFerhelPage)
  },
  {
    path: 'magia',
    loadComponent: () => import('./pages/magia/magia.page').then( m => m.MagiaPage)
  },
  {
    path: 'personajes',
    loadComponent: () => import('./pages/personajes/personajes.page').then( m => m.PersonajesPage)
  },
  {
    path: 'sala-pj/:sala',
    loadComponent: () => import('./pages/sala-pj/sala-pj.page').then( m => m.SalaPjPage)
  },
  {
    path: 'personaje/:personaje',
    loadComponent: () => import('./pages/personaje/personaje.page').then( m => m.PersonajePage)
  },
  {
    path: 'inmortales',
    loadComponent: () => import('./pages/inmortales/inmortales.page').then( m => m.InmortalesPage)
  },
  {
    path: 'inmortales/bishnas',
    loadComponent: () => import('./pages/bishnas/bishnas.page').then( m => m.BishnasPage)
  },
  {
    path: 'geografia/:territorio/lugares-territorio',
    loadComponent: () => import('./pages/lugares-territorio/lugares-territorio.page').then( m => m.LugaresTerritorioPage)
  },
  {
    path: 'lunas',
    loadComponent: () => import('./pages/lunas/lunas.page').then( m => m.LunasPage)
  },
  {
    path: 'lunas/:luna',
    loadComponent: () => import('./pages/entrada-luna/entrada-luna.page').then( m => m.EntradaLunaPage)
  },
  {
    path: 'ferhel/biomas',
    loadComponent: () => import('./pages/biomas/biomas.page').then( m => m.BiomasPage)
  },
  {
    path: 'baluartes',
    loadComponent: () => import('./pages/baluartes/baluartes.page').then( m => m.BaluartesPage)
  },
  {
    path: 'opciones',
    loadComponent: () => import('./pages/opciones/opciones.page').then( m => m.OpcionesPage)
  },
  {
    path: 'baluartes/baluartes-menu',
    loadComponent: () => import('./pages/baluartes-menu/baluartes-menu.page').then( m => m.BaluartesMenuPage)
  },
  {
    path: 'baluartes/baluartes-tipo',
    loadComponent: () => import('./pages/baluartes-tipo/baluartes-tipo.page').then( m => m.BaluartesTipoPage)
  },
  {
    path: 'baluartes/baluartes-artefactos',
    loadComponent: () => import('./pages/baluartes-artefactos/baluartes-artefactos.page').then( m => m.BaluartesArtefactosPage)
  },
  {
    path: 'baluartes/baluartes-tallistas',
    loadComponent: () => import('./pages/baluartes-tallistas/baluartes-tallistas.page').then( m => m.BaluartesTallistasPage)
  },
  {
    path: 'magia/:tipo',
    loadComponent: () => import('./pages/magia-tipo/magia-tipo.page').then( m => m.MagiaTipoPage)
  }










];
