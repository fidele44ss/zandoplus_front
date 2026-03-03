import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterSideBar } from './filter-side-bar';

describe('FilterSideBar', () => {
  let component: FilterSideBar;
  let fixture: ComponentFixture<FilterSideBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterSideBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterSideBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
