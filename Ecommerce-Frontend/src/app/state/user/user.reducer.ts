import { createReducer, on } from "@ngrx/store";
import {loadUser,loadFailureUser,loadSuccessUser} from '../user/user.actions';
import { User } from "./user.model";

export interface UserState {
    user: User | null,
    loading: boolean,
    error: string | null
}

const initialState: UserState = {
    user: null,
    loading: false,
    error: null

}

export const userReducer = createReducer(initialState,
    on(loadUser, (state) => ({ ...state, loading: true })),
    on(loadSuccessUser, (state, { user }) => ({ ...state, loading: false, user })),
    on(loadFailureUser, (state, { error }) => ({ ...state, loading: false, error }))
);
