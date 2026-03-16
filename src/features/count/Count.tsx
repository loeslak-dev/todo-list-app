import { useState } from "react";
import MyButton from "../../components/button/MyButton";

const Count = () => {
  const [count, setCount] = useState<number>(0);

  return (
    <>
      <h1>All task {count}</h1>
      <MyButton
        title="Add new task"
        onClick={() => setCount(count + 1)}
      />
    </>
  )
}

export default Count;