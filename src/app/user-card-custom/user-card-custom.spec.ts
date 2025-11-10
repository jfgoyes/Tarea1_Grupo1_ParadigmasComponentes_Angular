import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCardCustom } from './user-card-custom';

describe('UserCardCustom', () => {
  let component: UserCardCustom;
  let fixture: ComponentFixture<UserCardCustom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserCardCustom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserCardCustom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
