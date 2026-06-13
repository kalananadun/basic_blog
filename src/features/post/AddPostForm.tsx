import React from 'react'
import { useState } from 'react'
import { useAppDispatch ,useAppSelector} from '../../app/hook';
import {addPost} from "./postSlice.ts"
//import type { Post } from './postSlice'
import {selectAllUsers} from "../users/usersSlice";

import './style/addPost.css';
const AddPostForm = () => {
    
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [userId, setUserId]= useState(-1);
    const dispatch = useAppDispatch();
    const users = useAppSelector(state=>state.users.users);
    const onPostSubmit =(e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        // here goes the post submit logic
        
        dispatch(addPost(title,content,userId));
        // use of the dispatch the addpost reducer 
        setTitle('');
        setContent("");
        setUserId(-1);
        
    }
  return (
    <div >
        <form onSubmit={onPostSubmit} className='form-container'>
            <label htmlFor="">Title</label>
            <input type="text" value={title} onChange={(e)=>{setTitle(e.target.value)}}/>
            <label htmlFor="">Content</label>
            <textarea value={content} onChange={(e)=>{setContent(e.target.value)}}/>
            <label htmlFor="">Author</label>
            <select value={userId} onChange={(e)=>{setUserId(Number(e.target.value))}}>
                <option value={-1}>Select Author</option>
                {
                    users.map(user=>{
                        return(
                            <option key={user.id} value={user.id}>{user.name}</option>
                        )
                    })
                }
            </select>
            <button type="submit" >Submit</button>
        </form>,cont
    </div>
  )
}

export default AddPostForm
