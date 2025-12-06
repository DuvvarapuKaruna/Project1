import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpyimgOnYourPhoneComponent } from './spyimg-on-your-phone.component';

describe('SpyimgOnYourPhoneComponent', () => {
  let component: SpyimgOnYourPhoneComponent;
  let fixture: ComponentFixture<SpyimgOnYourPhoneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpyimgOnYourPhoneComponent]
    });
    fixture = TestBed.createComponent(SpyimgOnYourPhoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
