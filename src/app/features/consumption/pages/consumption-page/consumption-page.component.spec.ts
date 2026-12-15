import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsumptionPageComponent } from './consumption-page.component';

describe('ConsumptionPageComponent', () => {
  let component: ConsumptionPageComponent;
  let fixture: ComponentFixture<ConsumptionPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsumptionPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsumptionPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
