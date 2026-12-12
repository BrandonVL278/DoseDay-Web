import { TestBed } from '@angular/core/testing';
import { UsageSchedulesService } from './usage-schedules.service';

describe('UsageSchedulesService', () => {
  let service: UsageSchedulesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsageSchedulesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
