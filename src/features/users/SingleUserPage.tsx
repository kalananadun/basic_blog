import React from 'react'
import { useParams } from 'react-router'
import { selectUserById } from './usersSlice';
import { useAppSelector } from '../../app/hook';
import { selectAllPosts , getPostsByUserId} from '../post/postSlice';

const SingleUserPage = () => {
    const {userid} = useParams();
    const user :any= useAppSelector(state=>selectUserById(state,String(userid)))
    const postsOfUser = useAppSelector(state=>getPostsByUserId(state,String(userid)))
    if(!user){
        return(
            <div>
                NoUser as such
            </div>
        )
    }
  return (
    <>
      <div>
        { user?.name} {" "}
        { user.email}
      </div>
      <div>
        {
          postsOfUser.map(post=>{
            return(
              <div key={post.id}>
                {post.title}
              </div>
            )
          })
        }
      </div>
      {console.log(postsOfUser)}
    </>
  )
}

export default SingleUserPage
