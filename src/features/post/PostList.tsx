import React, { useEffect } from 'react';
import { useAppSelector } from '../../app/hook';
//import type { Post } from './postSlice'
import './style/addPost.css';
import { selectAllUsers } from '../users/usersSlice';
import {  getPostError, getPostStatus, selectAllPosts } from './postSlice';
import PostExcerpt from './PostExcerpt';
const PostList = () => {
    
    const posts = useAppSelector(selectAllPosts);
    const users = useAppSelector(selectAllUsers);
    const error = useAppSelector(getPostError);
    const status = useAppSelector(getPostStatus);

    
    return(
        <>
            { posts.map(post => {
                return(
                    <PostExcerpt key={post.id} post={post}/>
                    
                )

            })}
            
            
        </>
    )
    
}

export default PostList