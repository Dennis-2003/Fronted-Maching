import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class sedeService {
  private apiUrl = 'http://localhost:9090/api/sedes';

  constructor(private http: HttpClient) {}
 getSedes(): Observable<any[]> {
  return this.http.get<any>(this.apiUrl).pipe(
    map(res => {
      const sedesObj = res._embedded ? res._embedded.sedeList : res;
      return Array.isArray(sedesObj) ? sedesObj : Object.values(sedesObj);
    })
  );
}
}
