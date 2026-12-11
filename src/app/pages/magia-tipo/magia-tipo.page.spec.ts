import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MagiaTipoPage } from './magia-tipo.page';

describe('MagiaTipoPage', () => {
  let component: MagiaTipoPage;
  let fixture: ComponentFixture<MagiaTipoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MagiaTipoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
