import React from 'react'
import type { Post } from './postSlice'
import {useParams , useNavigate } from "react-router";
import {selectPostById} from "./postSlice";
import {useAppSelector} from "../../app/hook";
import PostExcerpt from "./PostExcerpt";
const SinglePostPage = () => {
    // retrieve the post id from parameters 
    const {postId} = useParams()
    const post = useAppSelector(state=>selectPostById(state,String(postId)));
    const navigate = useNavigate();

    if (!post) {
        return (
            <div>
                Post not found
            </div>
        );
    }

    return (
        <div>
            <h1>{post.title} </h1>
            <h2>{post.content}</h2>
            <button onClick={()=>navigate(`/edit/${post.id}`)}>Edit post</button>
            <button onClick={()=>navigate("/")}>Back to Home</button>

        </div>
    )
}

export default SinglePostPage
