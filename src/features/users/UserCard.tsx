import React from 'react'
import "./style/userCard.css"
import type {User} from "./usersSlice"
const UserCard = ({user}: {user: User}) => {

  return (
    <div className='userCard'>
        <h2>{user.id} {user.name}</h2>
    </div>
  )
}

export default UserCard
