import starOutline from '../../assets/star-outline.svg'
import './tasks.css';

const Tasks = () => {
  return (
    <main className='task-container'>
      <section className="task-box">
        <div className='check'>check</div>
        <div>
          <div className='task-name'>Task name</div>
          <div className='tag'>Tag</div>
        </div>
        <img src={starOutline} className='favorite'></img>
      </section>
    </main>
  )
}

export default Tasks