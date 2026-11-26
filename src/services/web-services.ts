import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Service()
export class WebServices {
   private readonly http = inject(HttpClient);
    getBusinesses() {
       return this.http.get<any>(
      'http://localhost:5000/api/v1.0/allbusinesses');
 }

}
