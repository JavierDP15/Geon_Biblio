import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BaluartesTallistasPage } from './baluartes-tallistas.page';

describe('BaluartesTallistasPage', () => {
  let component: BaluartesTallistasPage;
  let fixture: ComponentFixture<BaluartesTallistasPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BaluartesTallistasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
