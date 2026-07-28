import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, catchError, Observable, of } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { User } from '../state/user/user.model';


/*export interface User {
  id: Number;
  role: String;
  name: String;
}*/

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl: any = "http://localhost:5000/api/";
  private roleSubject = new BehaviorSubject<string | null>(null);
  role$ = this.roleSubject.asObservable();
  private nameSubject = new BehaviorSubject<string | null>(null);
  name$ = this.nameSubject.asObservable();
  private idSubject = new BehaviorSubject<string | null>(null);
  id$ = this.idSubject.asObservable();

  constructor(private http: HttpClient) {
    this.setInitialRole();
  }


  setInitialRole() {
    var token = localStorage.getItem('authToken');
    if (token) {
      var decode: any = jwtDecode(token);
      this.roleSubject.next(decode?.role || null);
      this.nameSubject.next(decode?.name || null);
      this.idSubject.next(decode?.id || null);
    }
  }

  registerUser(data: any): Observable<any> {
    return this.http.post(this.baseUrl + "auth/register", data);
  }

  loginUser(data: any): Observable<any> {
    return this.http.post(this.baseUrl + "auth/login", data);
  }

  getAllProducts() {

    return this.http.get(this.baseUrl + "product");
  }

  addProduct(formData: any) {

    return this.http.post(this.baseUrl + "product/addProduct", formData);
  }

  deleteProduct(data: any) {

    return this.http.delete(this.baseUrl + `product/${data.Id}`);
  }

  updateProduct(data: any) {

    return this.http.put(this.baseUrl + "product", data);
  }

  getCartItemByUser(userId: any) {
    return this.http.get(this.baseUrl + `cart/${userId}`);
  }

  addToCart(data: any) {
    return this.http.post(this.baseUrl + "cart", data);
  }

  removeCart(id: any,obj:any) {
    return this.http.delete(this.baseUrl + `cart?id=${id}&obj=${obj}`);
  }

  getOrder(id:any){
    return this.http.get(this.baseUrl + `order/${id}`);
  }

  addOrder(data: any) {
    return this.http.post(this.baseUrl + "order", data);
  }

  getUserNameChatList(){
    return this.http.get(this.baseUrl + `chat`);
  }

  getChat(id:any){
    return this.http.get(this.baseUrl + `chat/${id}`);
  }

  getUser(): Observable<User>{
    return this.http.get<User>(this.baseUrl + `auth`);
  }

  updateUser(obj:any){
    return this.http.put(this.baseUrl + `auth`,obj);
  }

  setAuthToken(token: any) {
    localStorage.setItem('authToken', token);
    this.getUserRole();
    return;
  }

  removeAuthToken() {
    localStorage.setItem('authToken', '');
    this.roleSubject.next(null);
    this.nameSubject.next(null);
    this.idSubject.next(null);
    return;
  }

  getAuthToken() {
    var token = localStorage.getItem('authToken');
    var httpHeader = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return httpHeader;
  }

  getUserRole() {
    var token: any = localStorage.getItem('authToken');
    if (token == '' || token == null || token == undefined) return '';
    const decoded: any = jwtDecode(token);
    console.log("user role " + decoded.role);
    console.log("user name " + decoded.name);
    this.roleSubject.next(decoded?.role || null);
    this.nameSubject.next(decoded?.name || null);
    this.idSubject.next(decoded?.id || null);
    return decoded.role || '';
  }

}
