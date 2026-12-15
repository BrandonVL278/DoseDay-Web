import { TestBed } from '@angular/core/testing';
import { ConsumptionOccurrencesService } from './consumption-occurrences.service';

describe('ConsumptionOccurrencesService', () => {
  let service: ConsumptionOccurrencesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsumptionOccurrencesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
