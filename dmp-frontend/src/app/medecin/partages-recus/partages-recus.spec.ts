import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartagesRecus } from './partages-recus';

describe('PartagesRecus', () => {
  let component: PartagesRecus;
  let fixture: ComponentFixture<PartagesRecus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartagesRecus],
    }).compileComponents();

    fixture = TestBed.createComponent(PartagesRecus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
