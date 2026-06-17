import "./style/postexcerpt.css";
import type { Post } from './postSlice'
import ReactionButton from "./ReactionButton";
import { useNavigate, Link } from 'react-router';
import React from 'react'; // imported for optimisation purpose  no recommeneded only for practice purpose 
// created 

let PostExcerpt = ({post}: {post: Post}) => {
  return (
    <article className='post'>
        <h2>{post.title}</h2>
        <h3>{post.content}</h3>
        <ReactionButton post={post} />
        <Link to={`/post/${post.id}`}>View Post</Link>
    </article>
  )
} // const was removed on the same optimisation purpose as well. 

export default React.memo(PostExcerpt) // done to avoid re rendering 


// Normalisation of state structure is a recommended state structure E
/*
* No Duplication of data 
* Creates an id lookup
* Redux toolkit do this using the createEntityAdapterAPI
*  - this abstract the logics of the 
*/