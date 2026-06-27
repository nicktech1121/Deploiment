import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Partages } from './partages';

describe('Partages', () => {
  let component: Partages;
  let fixture: ComponentFixture<Partages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Partages],
    }).compileComponents();

    fixture = TestBed.createComponent(Partages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
