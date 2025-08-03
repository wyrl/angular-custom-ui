import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleCheckboxes } from './toggle-checkboxes';

describe('ToggleCheckboxes', () => {
  let component: ToggleCheckboxes;
  let fixture: ComponentFixture<ToggleCheckboxes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToggleCheckboxes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToggleCheckboxes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
