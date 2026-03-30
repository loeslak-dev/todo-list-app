import { useState } from 'react';
import type { Task } from '../../types/task';

type Props = {
  onTaskDone: () => void
  task: Task
}

const TaskItem = ( { onTaskDone, task }: Props) => {
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  return (
    <div 
      style={{background: 'skyblue'}}
      onClick={() => setIsDetailOpen(prev => !prev) }
    >
      <div>
        <input 
          type="checkbox" 
          checked={task.isDone}
          onChange={onTaskDone}
          onClick={(e) => e.stopPropagation()}
        />
      </div>
      {task.isDone ? (
        <del>title: {task.title}</del>
      ) : (
        <div>title: {task.title}</div>
      )}
      <div>
        {/* show date due */}
        <div>
          <span>date due: {task.dateTime.toLocaleString()}</span>
          <span>duration: {task.duration}</span>
        </div>
        {/* click for show detail */}
        {isDetailOpen && (
          <div>
            <div>{task.optional?.trim() ? task.optional : "none detail for this task"}</div>
          </div>
        )}
      </div>
    </div>
  )
};

export default TaskItem;