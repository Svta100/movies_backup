import { TestBed } from '@angular/core/testing';

import { SeasonDetails } from './season-details';

describe('SeasonDetails', () => {
  let service: SeasonDetails;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SeasonDetails);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
