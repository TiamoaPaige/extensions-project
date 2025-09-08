import Button from "./Button.jsx";
import MyToggle from "./MyToggle.jsx";
import "../App.css";

function Card({ id, logo, name, description, isActive, onRemoved, onToggle }) {
  return (
    <div className="dataCard">
      <img src={logo} alt={`${name} logo`} className="cardLogo" />
      <h4>{name}</h4>
      <p className="description">{description}</p>
      <Button
        onClick={() => onRemoved(id)}
        name="Remove"
        className="removeBtn"
      />

      <MyToggle
        isActive={isActive}
        onToggleChange={(newIsActive) => onToggle(id, newIsActive)}
      />
    </div>
  );
}
export default Card;
