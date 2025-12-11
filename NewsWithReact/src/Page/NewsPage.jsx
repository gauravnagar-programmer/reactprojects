import { useEffect } from "react";
import NewsCard from "../Components/Newscard";
// firebase.js
// const ApiKey = import.meta.env.VITE_API_KEY
import { useNewsContext } from "../context/Newscontext";
import Loader from "../Components/Loader";

const NewsPage = () => {

  const {news,setNews,NewsFetch,loader} =  useNewsContext()

  useEffect(()=>{
    (async ()=>{
      const data = await NewsFetch()
      setNews(data.articles)
      // console.log(data)
    })()
  },[])

   if(loader) return <Loader/> 
  // console.log(news)

  return (
    <div className="grid md:grid-cols-3 grid-cols-2 lg:grid-cols-4 gap-5">
   {
    news.map((newsDetails,index)=>{
      if(!newsDetails?.urlToImage?.trim()) return null
      if(!newsDetails.description) return null
      return(
        <NewsCard details={newsDetails} key={index}/>
      )
    })
   }
    </div>
  );
};



export default (NewsPage);