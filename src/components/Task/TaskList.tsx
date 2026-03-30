import { useState } from "react";
import type { Task } from "../../types/task";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

const TaskList = () => {
  
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);

  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (task: Task) => {
    setTasks((prev) => [...prev, task])
  }

  const handleTaskDone = (id: string) => {
    setTasks(prev => 
      prev.map((task) => 
        task.id === id
          ? { ...task, isDone: !task.isDone }
          : task
      )
    );
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsTaskFormOpen(true)}
      >
        add new task
      </button>

      {isTaskFormOpen && (
        <div className="popup">
          <TaskForm
            onAddTask={addTask}
            onClose={() => setIsTaskFormOpen(false)}
          />
        </div>
      )}

      {/* show task items */}
      <hr />
      <div>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            onTaskDone={() => handleTaskDone(task.id)}
            task={task}
          />
        ))}
      </div>
    </div>
  )
}

export default TaskList;