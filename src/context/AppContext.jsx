import { createContext, useState } from "react";
import {baseUrl} from "../baseUrl"
import { useNavigate } from "react-router-dom";

// ====== STEP 1 -> creating context ======
export const AppContext = createContext();

export default function AppContextProvider({children}){

    const [loading, setLoading] =useState(false);
    const [posts, setPosts] =useState([]);
    const [page, setPage] =useState(1);
    const [totalPages, setTotalPages] =useState(null);
    const navigate = useNavigate();

    async function fetchBlogPosts(page=1, tag=null, category) {
        setLoading(true);
        let url = `${baseUrl}?page=${page}`;
        if(tag){
            url += `&tag=${tag}`;
        }
        if(category){
            url += `&category=${category}`;
        }
        try {
            const res = await fetch(url);
            const data = await res.json();
            
            if(!data.posts || data.posts.length === 0)
                throw new Error("Naman, Something went wrong")
            
            setPage(data.page);
            setPosts(data.posts);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.log("Error in fetching data:- ", error);
            setPage(1);
            setPosts([]);
            setTotalPages(null);
        }
        setLoading(false);
    }

    
    function pageChangeHandler(page){
        navigate({search: `?page=${page}`});
        setPage(page);
    }

    // ====== STEP 2 -> providing context ======
    const value ={
        loading,
        setLoading,
        posts,
        setPosts,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        pageChangeHandler,
    };

    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}
