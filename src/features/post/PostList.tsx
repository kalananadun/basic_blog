import React, { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hook';
//import type { Post } from './postSlice'
import './style/addPost.css';
import { selectAllUsers } from '../users/usersSlice';
import { fetchPosts, getPostError, getPostStatus, selectAllPosts } from './postSlice';
import { fetchUsers } from '../users/usersSlice';
import PostExcerpt from './PostExcerpt';
const PostList = () => {
    const dispatch = useAppDispatch();
    const posts = useAppSelector(selectAllPosts);
    const users = useAppSelector(selectAllUsers);
    const error = useAppSelector(getPostError);
    const status = useAppSelector(getPostStatus);

    useEffect(()=>{
        if(status === "idle"){
            dispatch(fetchPosts());
            dispatch(fetchUsers());
        }
    },[status,dispatch])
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