import React from 'react'
import { reactionAdded } from './postSlice'
import { useAppDispatch } from '../../app/hook'
import type { Post, ReactionType } from './postSlice'
const reactionEmoji: Record<ReactionType, string> = {
  thumbsup: "👍",
  wow: "😮",
  heart: "❤️",
  coffee: "☕",
  rocket: "🚀",
};
const ReactionButton = ({post}:any) => {
    const dispatch = useAppDispatch();
    // 
    const reactionButtons = Object.entries(reactionEmoji).map(([name, emoji]) => {  
        return (
            <button key={name} type='button' onClick={() => dispatch(reactionAdded({ postId: post.id, reaction: name as ReactionType}))}>
                {emoji} {post.reaction[name]}
            </button>
        )
    })
  return (
    <>
        {reactionButtons}
    </>
  )
  
}


export default ReactionButton
