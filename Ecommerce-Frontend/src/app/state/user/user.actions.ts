import { User } from "./user.model";
import { props, createAction } from "@ngrx/store";


export const loadUser = createAction("[User] load user");
export const loadSuccessUser = createAction("[User] load success user", props<{ user: User }>());
export const loadFailureUser = createAction("[User] load failure user", props<{ error: string }>());