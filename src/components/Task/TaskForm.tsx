import { useState } from "react";
import type { Task } from "../../types/task";

type Props = {
  onAddTask: (task: Task) => void,
  onClose: () => void
}

const TaskForm = ({ onAddTask, onClose }: Props) => {

  const [title, setTitle] = useState<string>("");
  const [dateDue, setDateDue] = useState<string>("");
  const [time, setTime] = useState<string>("");

  // duration
  const durationOptions = [
    {value: 1 , label: '1 minute' },
    {value: 5 , label: '5 minute' },
    {value: 10, label: '10 minute'},
    {value: 15, label: '15 minute'},
    {value: 30, label: '30 minute'},
    {value: 60, label: '1 hour'   },
    {value: 90, label: '1.5 hour' }
  ];
  const [duration, setDuration] = useState<number>(durationOptions[0].value);
  const handleDurationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setDuration(Number(e.target.value));
  };

  // alert
  const alertOptions = [
    {value: 0, label: 'at start of task'},
    ...durationOptions
  ];
  const [alert, setAlert] = useState<number[]>([]);
  const toggleAlert = (value: number) => {
    setAlert((prev) => 
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  const repeatOptions = ["once", "daily", "weekly", "monthly"];
  const [repeat, setRepeat] = useState<string>(repeatOptions[0]);
  const [optional, setOptional] = useState<string>("");

  const handleTaskSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dateTime = new Date(`${dateDue}T${time}`);
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      dateTime,
      duration,
      alert,
      repeat,
      optional,
      isDone: false
    };

    console.log(task);
    onAddTask(task);

    // RESET FORM
    setTitle("");
    setDateDue("");
    setTime("");
    setDuration(durationOptions[0].value);
    setAlert([]);
    setRepeat(repeatOptions[0]);
    setOptional("");

    // close taskForm
    onClose();
  }

  return (
    <div>
      <div>Add New Task</div>
      <hr />
      <form onSubmit={handleTaskSubmit}>
        <section>
          <div>part 1</div>
          <label htmlFor="title">
            <div>Title</div>
            <input 
              name="title"
              id="title" 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)} 
              required 
            />
          </label>
          <label htmlFor="dateDue">
            <div>Date due</div>
            <input 
              name="dateDue"
              id="dateDue"
              type="date"
              value={dateDue}
              onChange={(e) => setDateDue(e.target.value)}
              required
            />
          </label>
          <label htmlFor="time">
            <div>Time</div>
            <input 
              name="time"
              id="time"
              type="time" 
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </label>
          <label htmlFor="duration">
            <div>Duration</div>
            <select 
              name="duration" 
              id="duration"
              value={duration} 
              onChange={handleDurationChange}
            >
              {durationOptions.map(({value, label}) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <div>duration: {duration}</div>
          </label>
        </section>

        <hr />

        <section>
          <div>part 2</div>
          <div>
            <div>Alert before</div>
            {alertOptions.map(({value, label}) => (
            <label key={value} htmlFor={`alert-${value}`}>
              <input 
                name="alert"
                id={`alert-${value}`}
                type="checkbox"
                value={value}
                checked={alert.includes(value)}
                onChange={() => toggleAlert(value)}
              />
              {label}
            </label>
          ))}
          </div>
          <div>
            <div>Repeat</div>
            {repeatOptions.map((option) => (
              <label key={option} htmlFor={`repeat-${option}`}>
                <input 
                  name="repeat"
                  id={`repeat-${option}`}
                  type="radio"
                  value={option}
                  checked={repeat === option}
                  onChange={(e) => setRepeat(e.target.value)} 
                />
                {option}
              </label>
            ))}
          </div>
          <label htmlFor="optional">
            <div>Optional</div>
            <textarea 
              name="optional" 
              id="optional" 
              value={optional}
              onChange={(e) => setOptional(e.target.value)}
              placeholder="Add notes, meeting links or phone number."
            />
          </label>
        </section>

        <hr />

        <button 
          type="submit" 
          disabled={!title || !dateDue || !time}
        >Add Task</button>
      </form>
      <div>
        <button
          type="button"
          onClick={onClose}
        >X</button>
      </div>
    </div>
  )
}

export default TaskForm;