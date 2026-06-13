import React,{useEffect} from 'react'
import {useAppSelector, useAppDispatch} from "../../app/hook";
import {selectAllUsers,fetchUsers} from "./usersSlice";
import UserCard from "./UserCard";
const UserList = () => {
   const dispatch = useAppDispatch();
   const status = useAppSelector(state=>state.users.status);
   

   const users = useAppSelector(selectAllUsers);
    useEffect(()=>{
        if(status === "idle"){
            dispatch(fetchUsers());
        }
    },[status,dispatch])
  return (
    <div>
      {
        users.map(user=>{
            return(
                <UserCard key={user.id} user={user}/>
            )
        })
      }
    </div>
  )
}

export default UserList
