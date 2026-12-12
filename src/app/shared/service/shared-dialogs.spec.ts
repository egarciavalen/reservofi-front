import { TestBed } from '@angular/core/testing';

import { SharedDialogs } from './shared-dialogs';

describe('SharedDialogs', () => {
  let service: SharedDialogs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedDialogs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
