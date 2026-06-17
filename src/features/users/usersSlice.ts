import {
    createSlice ,
    createEntityAdapter
} from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type {RootState} from "../../app/store";
import {createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
interface Geo {
  lat: string;
  lng: string;
}

interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}



interface UserState{
    users: User[],
    status : "idle" | "loading" | "succeeded" | "failed",
    error : string
}

const initialState : UserState = {
    users : [],
    status : "idle",
    error : ""

}
const baseURL = "https://jsonplaceholder.typicode.com/users";
export const fetchUsers = createAsyncThunk("users/fetchUsers",async()=>{
    const response = await axios.get(baseURL);
    return response.data;
})

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers:{
        addUser : (state,action: PayloadAction<User>)=>{
            state.users.push(action.payload);
        }
    },
    extraReducers(builder){
        builder.addCase(fetchUsers.fulfilled,(state,action :PayloadAction<User[]>)=>{
            state.users = state.users.concat(action.payload);
            //console.log(state.users);
            state.status = "succeeded";
        });
        builder.addCase(fetchUsers.pending,(state)=>{
            state.status = "loading";
        });
        builder.addCase(fetchUsers.rejected,(state,action)=>{
            state.status = "failed";
            state.error = action.error.message || "Failed to fetch users";
        });
    }
})

export default userSlice.reducer;
export const selectAllUsers = (state:RootState)=> {
    let users = state.users.users;
    console.log(users);
    return users};
export const getUsersStatus = (state:RootState)=> {return state.users.status};
export const getUsersError = (state:RootState)=> {return state.users.error};
// select user by id selector 
export const selectUserById = (state:RootState,userId : string)=>{
    //let user = state.users.users.find(user=> user.id == Number(userId));
    //console.log(user);
    return state.users.users.find(user=> user.id == Number(userId));
}
export type {User}