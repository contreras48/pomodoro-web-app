import { faArrowUp, faArrowDown } from '@fortawesome/free-solid-svg-icons'

import Button from "./Button.jsx";

function Input(props) {
  const time = props.time;
  const setTime = props.setTime;

  const handleClickDecrement = () => {
    if (time > 1) {
      setTime(time - 1);
    }
  };

  const handleClickIncrement = () => {
    if (time < 60) {
      setTime(time + 1);
    }
  };

  return (
    <div>
      <div>
        <p
          id={`${props.label.toLowerCase()}-label`}
        >{`${props.label} Length`}</p>
      </div>
      <div className={"row"}>
        <Button
          id={`${props.label.toLowerCase()}-decrement`}
          onclick={handleClickDecrement}
          icon={faArrowDown}
        />
        <span id={`${props.label.toLowerCase()}-length`}>{time}</span>
        <Button
          id={`${props.label.toLowerCase()}-increment`}
          onclick={handleClickIncrement}
          icon={faArrowUp}
        />
      </div>
    </div>
  );
}

export default Input;