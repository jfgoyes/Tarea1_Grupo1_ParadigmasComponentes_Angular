import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListCustom } from './user-list-custom';

describe('UserListCustom', () => {
  let component: UserListCustom;
  let fixture: ComponentFixture<UserListCustom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserListCustom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListCustom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
