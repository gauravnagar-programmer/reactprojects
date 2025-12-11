export default function NewsCard({details}) {

  // console.log(details)
  return(
    <div   className="card bg-base-200 rounded-md   shadow-sm">
  <figure>
    <img
    className="w-full aspect-video object-contain"
  src={details?.urlToImage}
    alt="news"
    onError={(e)=>{
      e.target.src="/breakingNews.webp"
    }}
    
    
/>
  </figure>
  <div className="card-body">
    <h2 className="card-title line-clamp-2">{details.title}</h2>
    <p className="line-clamp-3">{details?.description}</p>
    <div className="card-actions justify-end">
      <button onClick={()=> window.open(details.url)} className="btn mt-3 hover:bg-white hover:text-black badge-outline">Read More</button>
    </div>
  </div>
</div>
  )
}