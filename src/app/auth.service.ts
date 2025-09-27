import { Injectable,  PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformServer, isPlatformBrowser } from '@angular/common';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Router} from "@angular/router";
import { Observable, BehaviorSubject } from 'rxjs';
import { CookieService } from "ngx-cookie-service";


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private httpClient: HttpClient, private router:Router, private coockieService: CookieService) { }
  //check for if logged in
 
  public userStatus: string;
  public userStatusChanges: BehaviorSubject<string> = new BehaviorSubject<string>(this.userStatus);

  setUserStatus(userStatus: any): void {
    this.userStatus = userStatus;
    this.userStatusChanges.next(userStatus);
  }


  //login
  public login(email:string, password:string){

    const headers = new HttpHeaders()
    .set('Content-Type', 'application/json')
  
    let user = {
      email: email,
      password: password
    }

    
    //send a post request to the 
    this.httpClient.post("http://localhost:4000/api/auth/login", JSON.stringify(user), {headers: headers}).subscribe(res => {
        //set the token to localStorage
       console.log(res);
       if(res.hasOwnProperty("token")){
        this.coockieService.set("access-token", res["token"]);
        this.router.navigate(["/"]);
       }
     
       
     
    });
   
  }

  public logout(){
    //just remove the access token and redirect
    console.log("user logged out successfully");
    this.router.navigate(["/login"]); 
    
  }

  //signup
  public signup(email:string, password:string){
    
    const headers = new HttpHeaders()
    .set('Content-Type', 'application/json')
  
    let user = {
      email: email,
      password: password
    }

    //send a post request to the 
    this.httpClient.post("http://localhost:4000/api/auth/signup", JSON.stringify(user), {headers: headers}).subscribe(res => {
        //set the token to localStorage
     console.log(res)
     if(res.hasOwnProperty("token")){
      this.coockieService.set("access-token", res["token"]);
      this.router.navigate(["/"]);
     }
   
    });
  }

  
  public getStatusOnRefresh(){
    console.log(false);  
  
  }

}
