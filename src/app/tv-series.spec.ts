import { TestBed } from '@angular/core/testing';

import { TvSeries } from './tv-series';

describe('TvSeries', () => {
  let service: TvSeries;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TvSeries);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
