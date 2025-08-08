import { useState } from "react";

function Search({ inventory }) {
  //Current value and results that gets updated for each render
  const [value, setValue] = useState("");
  const [results, setResults] = useState([]);

  //Each object is iterated and checks if there match with what is typed in the search bar
  const filterResults = (input) => {
    const filtered = inventory.filter((item) =>
      item.name.toLowerCase().includes(input.toLowerCase())
    );

    //Value that is a match is added to the result, which will be displayed
    setResults(filtered);
  };

  //Is the input the user submitted. It connects to a function. The final values are then are updated by using the updated functions
  const handleChange = (e) => {
    const input = e.target.value;

    console.log("hello", e.target.value);

    setValue(input);
    filterResults(input);
  };

  const searchItem = () => {
    filterResults(value);
  };

  return (
    <>
      <input
        name="inventory-search"
        type="text"
        placeholder="Search for inventory"
        className="search-input"
        value={value}
        onChange={handleChange}
      />
      <button onClick={searchItem}>Search</button>

      <div>
        {results.map((item) => (
          <div key={item.id}>
            {item.name} — Quantity: {item.quantity}
          </div>
        ))}
      </div>
    </>
  );
}

export default Search;
