import TaskList from './components/Task/TaskList'
import Navbar from './components/Navbar/Navbar'
import './App.css'

function App() {

  return (
    <div className='app-container'>
      <aside id='w20'>
        <Navbar></Navbar>
      </aside>
      <main id='w80'>
        <h1>My todo list</h1>
        <hr />
        <TaskList></TaskList>
      </main>
    </div>
  )
}

export default App