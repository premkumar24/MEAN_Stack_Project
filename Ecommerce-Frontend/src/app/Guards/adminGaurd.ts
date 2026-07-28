import { Injectable } from "@angular/core";
import { ApiService } from "../services/api.service";
import { CanActivate, Route } from "@angular/router";
import { Router } from "@angular/router";

@Injectable({
    providedIn: 'root',
})
export class AdminGaurd {
    constructor(private apiService: ApiService , private router : Router) { }
    canActivate() :boolean {
        var role : any= this.apiService.getUserRole();
        console.log("role "+role);
        if(!role) return false;
        else if(role == 'admin') return true;
        else{
            this.router.navigate(['/']);
            console.log("Denied Access")
            return false;
        } 
    }

}