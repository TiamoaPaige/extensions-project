import { useState } from "react";
import data2 from "../Data/data.js";
import Card from "../Components/Card.jsx";
import Button from "../Components/Button.jsx";
import logo from "/images/logo.svg";

function Home() {
  const [data, setData] = useState(data2);
  const [filter, setFilter] = useState("all");

  function removeItem(id) {
    setData((prev) => prev.filter((item) => item.id !== id));
  }

  function handleToggleChange(id, newIsActive) {
    setData((prevData) =>
      prevData.map((item) =>
        item.id === id ? { ...item, isActive: newIsActive } : item
      )
    );
  }

  function showAll() {
    setFilter("all");
  }
  function showActive() {
    setFilter("active");
  }
  function showInactive() {
    setFilter("inactive");
  }

  const filteredData = data.filter((item) =>
    filter === "active"
      ? item.isActive
      : filter === "inactive"
      ? !item.isActive
      : true
  );

  return (
    <>
      <div className="logo-header">
        <img src={logo} alt="logo" />
        <h1>Extensions List</h1>
      </div>
      <div className="filterbtns">
        <Button name="All" onClick={showAll} className="showALL" />
        <Button name="Active" onClick={showActive} className="showActive" />
        <Button
          name="Inactive"
          onClick={showInactive}
          className="showInactive"
        />
      </div>

      <div className="cards-grid">
        {filteredData.map((item) => (
          <Card
            key={item.id}
            id={item.id}
            logo={item.logo}
            name={item.name}
            description={item.description}
            isActive={item.isActive}
            onRemoved={removeItem}
            // ✨ ADDED: Pass the toggle handler function to each card
            onToggle={handleToggleChange}
          />
        ))}
      </div>
    </>
  );
}
export default Home;
