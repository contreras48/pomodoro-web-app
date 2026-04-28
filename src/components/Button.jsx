import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function Button(props) {
  const handleClick = () => props.onclick();

  return (
    <button id={props.id} onClick={handleClick}>
      <FontAwesomeIcon icon={props.icon} />
    </button>
  );
}

export default Button;