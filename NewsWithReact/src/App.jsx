
import './App.css'
import Category from './Components/Category'
import Navbar from './Components/Navbar'
import Wrapper from './Components/wrapper'
import NewsPage from './Page/NewsPage'

function App() {
 
return(
  <Wrapper >
  <Navbar className={"sticky top-0 z-20 "}/>
  < Category className="py-10 sticky top-14 z-10 bg-base-100"/>
  <NewsPage/>
  </Wrapper>
)

}

export default App
