import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BaluartesPage } from './baluartes.page';

describe('BaluartesPage', () => {
  let component: BaluartesPage;
  let fixture: ComponentFixture<BaluartesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BaluartesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
