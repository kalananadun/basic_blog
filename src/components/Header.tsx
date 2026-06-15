import React from 'react';
import "./style/header.css";
import { useAppSelector, useAppDispatch } from '../app/hook';
import { getCount , incrementCount } from '../features/post/postSlice';
const Header = () => {
    const count = useAppSelector(getCount);
    const dispatch = useAppDispatch();
  return (
    <header className='header'>
        <h1>My Blog</h1>
        <div className='count' onClick={()=>{dispatch(incrementCount())}}>{count}</div>
    </header>
  )
}

export default Header
