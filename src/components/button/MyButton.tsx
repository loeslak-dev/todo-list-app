interface MyButtonProps {
  title: string;
  onClick: () => void;
}

const MyButton = ({title, onClick}: MyButtonProps) => {

  return (
    <>
      <button onClick={onClick}>
        {title}
      </button>
    </>
  )
}

export default MyButton;