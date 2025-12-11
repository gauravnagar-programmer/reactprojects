import { useNewsContext } from "../context/Newscontext";

const Category = ({className}) => {

  const {setNews,NewsFetch} = useNewsContext()

  
  const Catagories = ["business","entertainment","general","health","science","sports","technology"]

  const handleClick = async (e)=>{
    const cat = e.target.value
    const data = await NewsFetch(`/Everything?q=${cat}&sortBy=publishedAt`)
      setNews(data.articles)
  }
  return (
   <div className={`flex justify-center items-center gap-5 max-w-full m-auto overflow-x-auto px-4 scroll-bar ${className}`}>

      {
        Catagories.map((category)=>
          
              <button key={category} onClick={handleClick} value={category} className="btn btn-outline btn-info">{category}</button>
        )
      }

    </div>
  );
};

export default (Category);