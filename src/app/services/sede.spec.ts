import { TestBed } from '@angular/core/testing';

import { sedeService } from './sedeService';

describe('SedeService', () => {
  let service: sedeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(sedeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
