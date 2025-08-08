function AddItem({ inventory }) {
  return (
    <div>
      <form>
        <p>
          <label>
            Name:
            <input type="text" />
          </label>
        </p>

        <p>
          <label>
            Quantity:
            <input type="number" min="1" />
          </label>
        </p>
      </form>
      <p>
        <label htmlFor="add-items">Choose a category:</label>

        <select name="supplies" id="add-items">
          <option value="">--Please choose an option--</option>
          <option value="Chicken">Chicken</option>
          <option value="Beef">Beef</option>
          <option value="Seafood">Seafood</option>
          <option value="Pork">Pork</option>
          <option value="Vegtables">Vegtables</option>
          <option value="Sauces">Sauces</option>
          <option value="Boxes">Boxes</option>
          <option value="Misc.">Misc</option>
        </select>
      </p>
    </div>
  );
}

export default AddItem;
