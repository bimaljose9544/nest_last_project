import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tophead } from './tophead';

describe('Tophead', () => {
  let component: Tophead;
  let fixture: ComponentFixture<Tophead>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tophead]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tophead);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
