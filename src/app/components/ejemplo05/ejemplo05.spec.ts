import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejemplo05 } from './ejemplo05';

describe('Ejemplo05', () => {
  let component: Ejemplo05;
  let fixture: ComponentFixture<Ejemplo05>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejemplo05]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejemplo05);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
