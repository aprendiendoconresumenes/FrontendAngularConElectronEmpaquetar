import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualizarProducto } from './actualizar-producto';

describe('ActualizarProducto', () => {
  let component: ActualizarProducto;
  let fixture: ComponentFixture<ActualizarProducto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ActualizarProducto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActualizarProducto);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
