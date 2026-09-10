import { useState, useEffect } from "react";
function Addproduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const fetchcategories = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/category/getcategory")
        console.log(response)
        const result = await response.json()
        //  console.log(result.data)
        setCategories(result.data)

      }
      catch (error) {
        console.error(error)
      }
    };
    fetchcategories()
  })
  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <h1 className="h4 mb-4 mt-4">Add product</h1>
      <form >
        <div className="mb-3">
          <label className="form-label">Product name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. add name"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            className="form-control"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g. 1500"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select category</option>
            {
              categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))

            }


          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="add description"
            rows={4}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Add product
        </button>
      </form>
    </div>
  );
}

export default Addproduct