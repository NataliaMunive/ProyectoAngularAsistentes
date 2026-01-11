import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsistenteListComponent } from './asistente-list.component';

describe('AsistenteListComponent', () => {
  let component: AsistenteListComponent;
  let fixture: ComponentFixture<AsistenteListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsistenteListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AsistenteListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
