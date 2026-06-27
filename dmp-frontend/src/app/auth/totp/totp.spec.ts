import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Totp } from './totp';

describe('Totp', () => {
  let component: Totp;
  let fixture: ComponentFixture<Totp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Totp],
    }).compileComponents();

    fixture = TestBed.createComponent(Totp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
