// import Count from './features/count/Count';
import Tasks from './components/task/Tasks'
import Navbar from './components/navbar/Navbar'
import './App.css'

function App() {

  return (
    <div className='app-container'>
      <aside id='w20'>
        <Navbar></Navbar>
      </aside>
      <main id='w80'>
        <h1>My todo list</h1>
        {/* <Count></Count> */}
        <Tasks></Tasks>
      </main>
    </div>
  )
}

export default App