import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejemplo07 } from './ejemplo07';

describe('Ejemplo07', () => {
  let component: Ejemplo07;
  let fixture: ComponentFixture<Ejemplo07>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejemplo07]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejemplo07);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
