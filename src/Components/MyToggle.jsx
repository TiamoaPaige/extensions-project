// src/Components/MyToggle.jsx

import Switch from "react-switch";

// This is a "controlled component." It receives its state and behavior from its parent.
const MyToggle = ({ isActive, onToggleChange }) => {
  return (
    <div className="toggle-wrapper">
      <label>
        <Switch
          onChange={onToggleChange}
          checked={isActive}
          className="react-switch"
          offColor="#475569"
          onColor="#ef4444"
          handleDiameter={20}
          height={28}
          width={48}
          checkedIcon={false}
          uncheckedIcon={false}
        />
      </label>
    </div>
  );
};

export default MyToggle;
