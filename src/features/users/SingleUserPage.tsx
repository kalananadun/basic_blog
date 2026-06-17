import React from 'react'
import { useParams } from 'react-router'
import { selectUserById } from './usersSlice';
import { useAppSelector } from '../../app/hook';
import { selectAllPosts , type Post} from '../post/postSlice';

const SingleUserPage = () => {
    const { userid } = useParams<{ userid: string }>();
    const user: any = useAppSelector(state => selectUserById(state, userid ?? ''))
    const userId = Number(userid);
    const postsOfUser: Post[] = useAppSelector(state =>
        selectAllPosts(state).filter(post => post.userId === userId)
    )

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
