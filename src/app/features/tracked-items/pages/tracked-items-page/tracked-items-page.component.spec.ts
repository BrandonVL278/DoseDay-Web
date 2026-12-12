import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TrackedItemsPageComponent } from './tracked-items-page.component';

describe('TrackedItemsPageComponent', () => {
  let component: TrackedItemsPageComponent;
  let fixture: ComponentFixture<TrackedItemsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrackedItemsPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TrackedItemsPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
