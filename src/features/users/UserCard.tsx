import React from 'react'
import "./style/userCard.css"
import type {User} from "./usersSlice"
import { Link } from 'react-router'
const UserCard = ({user}: {user: User}) => {

  return (
    <div className='userCard'>
        <h2>{user.id} {user.name}</h2>
        <Link to={`/users/${user.id}`}>See User</Link>
    </div>
  )
}

export default UserCard
