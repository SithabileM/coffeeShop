import {Routes,Route} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Menu from './Pages/Menu'
import Contact from './Pages/Contact'

function App (){
    return(
        <Routes>
            <Route path='/' element={<Home/>}/>
        </Routes>
        
        
    );
}
export default App;