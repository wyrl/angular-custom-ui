import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleText } from './toggle-text';

describe('ToggleText', () => {
  let component: ToggleText;
  let fixture: ComponentFixture<ToggleText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToggleText]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToggleText);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
