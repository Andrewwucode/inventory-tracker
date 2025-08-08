import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AddItem from "./addItem";
import Search from "./Search";
import Home from "./home";

import "./App.css";

function App() {
  const initialInventory = [
    {
      id: 1,
      name: "Soy Sauce",
      category: "sauce",
      quantity: 10,
      dateAdded: "2025-08-01",
    },
    {
      id: 2,
      name: "Garlic",
      category: "vegetable",
      quantity: 25,
      dateAdded: "2025-08-03",
    },
    {
      id: 3,
      name: "Ginger",
      category: "vegetable",
      quantity: 15,
      dateAdded: "2025-08-02",
    },
    {
      id: 4,
      name: "Rice",
      category: "grain",
      quantity: 50,
      dateAdded: "2025-08-01",
    },
    {
      id: 5,
      name: "Green Onions",
      category: "vegetable",
      quantity: 30,
      dateAdded: "2025-08-04",
    },
    {
      id: 6,
      name: "Bell Peppers",
      category: "vegetable",
      quantity: 20,
      dateAdded: "2025-08-02",
    },
    {
      id: 7,
      name: "Sesame Oil",
      category: "sauce",
      quantity: 8,
      dateAdded: "2025-08-03",
    },
    {
      id: 8,
      name: "Beef",
      category: "meat",
      quantity: 12,
      dateAdded: "2025-08-01",
    },
  ];

  const [currentInventory, setInventory] = useState(initialInventory);

  return (
    <Routes>
      <Route path="/" element={<Home inventory={currentInventory} />} />
      <Route path="/search" element={<Search inventory={currentInventory} />} />
      <Route
        path="/add"
        element={
          <AddItem inventory={currentInventory} setInventory={setInventory} />
        }
      />
    </Routes>
  );
}

export default App;
