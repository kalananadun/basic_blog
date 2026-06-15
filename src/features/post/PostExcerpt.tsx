import React from 'react'
import "./style/postexcerpt.css";
import type { Post } from './postSlice'
import ReactionButton from "./ReactionButton";
import { useNavigate, Link } from 'react-router';

// created 
const PostExcerpt = ({post}: {post: Post}) => {
  return (
    <article className='post'>
        <h2>{post.title}</h2>
        <h3>{post.content}</h3>
        <ReactionButton post={post} />
        <Link to={`/post/${post.id}`}>View Post</Link>
    </article>
  )
}

export default PostExcerpt
