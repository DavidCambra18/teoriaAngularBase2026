import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejemplo04b } from './ejemplo04b';

describe('Ejemplo04b', () => {
  let component: Ejemplo04b;
  let fixture: ComponentFixture<Ejemplo04b>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejemplo04b]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejemplo04b);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
