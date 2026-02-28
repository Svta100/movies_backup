import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Movieslists } from './movieslists';

describe('Movieslists', () => {
  let component: Movieslists;
  let fixture: ComponentFixture<Movieslists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Movieslists]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Movieslists);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
