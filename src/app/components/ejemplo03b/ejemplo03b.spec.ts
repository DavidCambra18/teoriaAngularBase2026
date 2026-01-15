import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ejemplo03b } from './ejemplo03b';

describe('Ejemplo03b', () => {
  let component: Ejemplo03b;
  let fixture: ComponentFixture<Ejemplo03b>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ejemplo03b]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ejemplo03b);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
