import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BaluartesTipoPage } from './baluartes-tipo.page';

describe('BaluartesTipoPage', () => {
  let component: BaluartesTipoPage;
  let fixture: ComponentFixture<BaluartesTipoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BaluartesTipoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
