import { TestBed } from '@angular/core/testing';

import { PepoleServies } from './pepole-servies';

describe('PepoleServies', () => {
  let service: PepoleServies;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PepoleServies);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
