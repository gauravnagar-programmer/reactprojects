import { createContext, useContext, useState } from "react";
import AxiosApi from "../Config/Axios";

const NewsContext = createContext()

const NewsProvider = ({children}) =>{

  const ApiKey = import.meta.env.VITE_API_KEY
  
  const [news,setNews] = useState([])
  const [loader,setLoader] = useState(false)
  
  const NewsFetch = async (url="/everything?q=india&sortBy=publishedAt") =>{
    setLoader(true)
  try {
     const response = await AxiosApi.get(`${url}&apiKey=${ApiKey}`)
     setLoader(false)
     return (response.data) 
    } catch (error) {
      setLoader(false)
      console.log(error)
    }
  }


  return(
    <NewsContext.Provider value={{news,setNews,NewsFetch,loader}}>
      {children}
    </NewsContext.Provider>
  )
}

const useNewsContext = () =>{
  return useContext(NewsContext)

}

export {useNewsContext,NewsProvider,NewsContext}