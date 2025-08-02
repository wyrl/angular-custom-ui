import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpywareForm } from './spyware-form';

describe('SpywareForm', () => {
  let component: SpywareForm;
  let fixture: ComponentFixture<SpywareForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SpywareForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SpywareForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
