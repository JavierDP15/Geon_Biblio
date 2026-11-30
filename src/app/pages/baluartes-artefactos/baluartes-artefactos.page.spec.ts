import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BaluartesArtefactosPage } from './baluartes-artefactos.page';

describe('BaluartesArtefactosPage', () => {
  let component: BaluartesArtefactosPage;
  let fixture: ComponentFixture<BaluartesArtefactosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BaluartesArtefactosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
