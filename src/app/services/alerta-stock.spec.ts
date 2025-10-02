import { TestBed } from '@angular/core/testing';

import { AlertaStock } from './alerta-stock';

describe('AlertaStock', () => {
  let service: AlertaStock;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AlertaStock);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
