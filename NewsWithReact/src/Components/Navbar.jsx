import { useNewsContext } from "../context/Newscontext"


export default function Navbar({className}){


  const {setNews,NewsFetch} = useNewsContext()

  let timer=null;

  const searchInput = async (e) =>{
    const searchValue = e.target.value
    if(!searchInput) return;

    clearTimeout(timer)

     timer = setTimeout( async () => {
      
      const data = await NewsFetch(`/everything?q=${searchValue}&sortBy=publishedAt`)
        setNews(data.articles)
    }, 1000);

  }


  return(
    <div className={`navbar bg-base-100 shadow-sm ${className}`}>
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">News24</a>
  </div>
  <div className="flex gap-2">
    <input onChange={searchInput} type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
    <div className="dropdown dropdown-end">
      
 
    </div>
  </div>
</div>
  )
}