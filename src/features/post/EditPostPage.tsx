import React from 'react'
import {useParams , useNavigate } from "react-router";
import {selectPostsById} from "./postSlice";
import {useAppSelector} from "../../app/hook";
import {useState} from "react";
import {selectAllUsers} from "../users/usersSlice";


const EditPostPage = () => {
    const {postId} = useParams();
    
    const post = useAppSelector(state=>selectPostsById(state,String(postId)));
    const users = useAppSelector(state=>selectAllUsers(state));
    const navigate = useNavigate();
    const [title, setTitle]= useState(post?.title);
    const [content, setContent] = useState(post?.content);
    const [author, setAuthor] = useState(post?.userId);
    {
        console.log(post)
    }
  return (
    <div>
      <form >
        <label htmlFor="title">Title</label>
        <input type="text" id='title' value={title} onChange={(e) => setTitle(e.target.value)} />
        <label htmlFor="content">Content</label>
        <input type="text" id='content' value={content} onChange={(e) => setContent(e.target.value)} />
        <label htmlFor="author">Author</label>
        <select id='author' value={author} onChange={(e) => setAuthor(e.target.value)}>
            <option value={-1}>Select Author</option>
            {
                users.map((user)=>{
                    return(
                        <option key={user.id} value={user.id}>{user.name}</option>
                    )
                })
            }
        </select>
      </form>
      <button onClick={()=>navigate(`/post/${post?.id}`)}>Back to Post</button>
      <button onClick={()=>navigate("/")}>Back to Home</button>
    </div>
  )
}

export default EditPostPage
