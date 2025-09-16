import Header from"./components/header";
import Footer from"./components/footer";
import Mid from "./components/mid";
import './App.css'

const App = () => {


return (
<>

 <div className='app-cont'>

    <header>
        <Header/>
    </header>
    <section>
     
     <div className='mid'>
        <Mid/>
     </div>
     

    </section>
    <footer>
        <Footer/>
    </footer>

    </div>


</>

)


}

export default App ;