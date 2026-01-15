import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejemplo06 } from './ejemplo06';

describe('Ejemplo06', () => {
  let component: Ejemplo06;
  let fixture: ComponentFixture<Ejemplo06>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejemplo06]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejemplo06);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
