import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Blogs from '../components/Blogs';
import Pagination from '../components/Pagination';

function TagPage() {
  
  const navigation = useNavigate();
  const location = useLocation();
  const tag = location.pathname.split('/').at(-1);
  
  return (
    <div>
      <Header />

      <div className='mt-[70px]'>
        <button onClick={() => navigation(-1)}>Back</button>
        <h2>Blogs Taggeed <span>#{tag}</span></h2>
      </div>

      <Blogs />
      <Pagination />
    </div>
  )
}

export default TagPage

