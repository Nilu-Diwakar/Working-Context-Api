import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Spinner from './Spinner';
import BlogDetails from './BlogDetails';

const Blogs = () => {
    // ====== STEP 3 -> consuming context ======
    const {posts, loading} = useContext(AppContext);     
       

  return (
    <div>
        {
            loading? (<Spinner />) : (
                posts.length === 0 ? (<div><p>No Post Found</p></div>) : (
                    posts.map((post) => (
                        <BlogDetails key={post.id} post={post}/>
                    ))
                )
            )
        }
    </div>
  )
}

export default Blogs
