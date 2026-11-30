import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BaluartesMenuPage } from './baluartes-menu.page';

describe('BaluartesMenuPage', () => {
  let component: BaluartesMenuPage;
  let fixture: ComponentFixture<BaluartesMenuPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BaluartesMenuPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
