import { useState, useEffect } from "react";

function Home({ inventory }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredInventory, setFilteredInventory] = useState(inventory);

  useEffect(() => {
    setFilteredInventory(inventory);
  }, [inventory]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const searchItem = () => {
    const results = inventory.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInventory(results);
    setSearchTerm(""); // ✅ Clear input after search
  };

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        placeholder="Search..."
        onChange={handleSearchChange}
      />
      <button onClick={searchItem}>Search</button>

      <div className="items">
        {filteredInventory.map((item) => (
          <div key={item.id}>
            {item.name} - {item.category} - {item.quantity} - {item.dateAdded}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
