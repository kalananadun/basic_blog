import {Routes, Route} from "react-router";
import Layout from "./layout/Layout";
import SinglePostPage from "./features/post/SinglePostPage";
import EditPostPage from "./features/post/EditPostPage";
import PostList from "./features/post/PostList";
import UserList from "./features/users/UserList";
import SingleUserPage from "./features/users/SingleUserPage";
import './App.css'
import { Navigate } from "react-router";

function App() {
 
  return (
    <>
    <Routes>
      <Route path="/" element={<Layout/>}>
        <Route index element={<PostList/>}/>
        <Route path="/post/:postId" element={<SinglePostPage/>}/>
        <Route path="/edit/:postId" element={<EditPostPage/>}/>
        <Route path="/users" element={<UserList/>}/>
        <Route path="/users/:userid" element={<SingleUserPage/>}></Route>
        <Route path="/*" element={<Navigate to={"/"} replace/>}></Route>
      </Route>
    </Routes>
    </>
  )
}

export default App
