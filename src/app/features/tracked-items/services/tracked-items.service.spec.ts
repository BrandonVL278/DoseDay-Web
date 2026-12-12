import { TestBed } from '@angular/core/testing';
import { TrackedItemsService } from './tracked-items.service';

describe('TrackedItemsService', () => {
  let service: TrackedItemsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrackedItemsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
