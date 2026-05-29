import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome implements OnInit{
  user:any;
  
  constructor(private router:Router){}

  ngOnInit(): void {
    const data=localStorage.getItem('user');
    if(data){
      this.user=JSON.parse(data);
    }
  }

  logout(){
    localStorage.clear();
    this.router.navigate(['/login']);
  }

}
