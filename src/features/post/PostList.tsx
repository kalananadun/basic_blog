import React, { useEffect } from 'react';
import { useAppSelector } from '../../app/hook';
//import type { Post } from './postSlice'
import './style/addPost.css';
import {  getPostError, getPostStatus, selectAllPosts } from './postSlice';
import PostExcerpt from './PostExcerpt';
const PostList = () => {
    const posts = useAppSelector(selectAllPosts);
    const error = useAppSelector(getPostError);
    const status = useAppSelector(getPostStatus);
    if(error){
        return <div>{error}</div>
    }
      
    return(
        <>
        {
            posts.map(
                (post)=>{
                   return( <PostExcerpt post={post}/>)
                }
            )
        }    
        
        </>
    )
    
}

export default PostList