import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Store } from '@ngrx/store';
import { loadUser } from '../state/user/user.actions';
import { User } from '../state/user/user.model';
import { BehaviorSubject, concatMap, delay, exhaustMap, fromEvent, map, mergeMap, Observable, of, retry } from 'rxjs';
import { selectUser } from '../state/user/user.selector';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  user$: any;
  userForm!: FormGroup;
  private noteSubject = new BehaviorSubject<String| null>(null);
  note$ = this.noteSubject.asObservable();
  constructor(private fb: FormBuilder, private store: Store) {
    //this.user$ = this.store.select(selectUser);
    this.userForm = this.fb.group({
      Name: ['', Validators.required],
      Email: ['', Validators.required],
      Password: ['', Validators.required],
      Phone: ['', Validators.required],
      Address: ['', Validators.required],
      Role: ['', Validators.required]
    })
  }
  ngOnInit(): void {
    this.store.dispatch(loadUser());
    this.tryMergeMap();
  }

  tryMergeMap(){
    this.user$ = of(1,2,3);
    this.user$.pipe(
      mergeMap((id:any)=>fetch(`http:localhost:3000/${id}`)
    )
  ).subscribe((data:any)=>console.log(data))
  }

  tryConcatMap(){
    this.user$  = of("Task1","Task 2");
    this.user$.pipe(retry(3),
      concatMap((value)=>of(value).pipe(delay(1000)))
    )
    .subscribe((data:any)=>console.log(data));
  }

  tryExhaustMap(){
    var button:any = document.getElementById("btnClick");
      fromEvent(button,'click')
      .pipe(
       exhaustMap(()=>fetch("/")) 
      )
      .subscribe((data:any)=>console.log(data))
  }

  observeNote(){
    this.note$.subscribe(({
      next : (data:any) =>{

      },
      error : (err:any) =>{
        
      }
    }))
  }

  getNote(){
    this.noteSubject.next("1");
  }
}
