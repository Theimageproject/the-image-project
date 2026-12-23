import { Injectable } from '@angular/core';
import { BehaviorSubject, distinctUntilChanged } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiLoadingService {
  private pendingRequests = 0;
  private readonly loadingSubject = new BehaviorSubject(false);

  readonly isLoading$ = this.loadingSubject.asObservable().pipe(distinctUntilChanged());

  async track<T>(request: () => Promise<T>): Promise<T> {
    this.pendingRequests += 1;
    this.loadingSubject.next(true);

    try {
      return await request();
    } finally {
      this.pendingRequests = Math.max(0, this.pendingRequests - 1);
      this.loadingSubject.next(this.pendingRequests > 0);
    }
  }
}
