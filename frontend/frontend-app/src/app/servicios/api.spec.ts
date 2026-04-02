import { TestBed } from '@angular/core/testing';
import { ApiService } from './api';  // ← Cambiar de 'Api' a 'ApiService'

describe('ApiService', () => {
  let service: ApiService;  // ← Cambiar de 'Api' a 'ApiService'

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiService);  // ← Cambiar de 'Api' a 'ApiService'
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});