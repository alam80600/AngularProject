import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { users } from '../interface/interface';

@Injectable({
  providedIn: 'root'
})
export class Product {
  constructor(private Http: HttpClient) { }

  url = "http://localhost:3000/users";

  getUserListService(): Observable<users[]> {
    return this.Http.get<users[]>(this.url)
  }
  getSingleUserService(userid: string): Observable<users> {
    return this.Http.get<users>(this.url + "/" + userid)
  }

  saveUserService(user: users): Observable<users> {
    return this.Http.post<users>(this.url, user)
  }
  updateUserService(user: users, iduser?:string): Observable<users> {
    return this.Http.put<users>(this.url+"/"+iduser, user)
  }
  deleteUserService(userid: string): Observable<users> {
    return this.Http.delete<users>(this.url + "/" + userid)
  }
}
