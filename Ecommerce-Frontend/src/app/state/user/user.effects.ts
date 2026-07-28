import { Injectable } from "@angular/core";
import { createEffect, Actions, ofType } from "@ngrx/effects";
import { loadFailureUser, loadSuccessUser, loadUser } from './user.actions';
import { ApiService } from "../../services/api.service";
import { of } from "rxjs";
import { mergeMap, catchError, map } from "rxjs/operators"; // ⬅️ FIXED: Use `rxjs/operators`

@Injectable()
export class UserEffects { // ⬅️ FIXED: Use plural name for class
  constructor(private actions$: Actions, private apiService: ApiService) {
    console.log("UserEffects Initialized ✅"); // Debugging log
  }

  loadUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadUser),
      mergeMap(() =>
        this.apiService.getUser().pipe(
          map((user: any) => loadSuccessUser({ user })),
          catchError((error) => of(loadFailureUser({ error }))) // ⬅️ FIXED: Corrected `catchError`
        )
      )
    )
  );
}
