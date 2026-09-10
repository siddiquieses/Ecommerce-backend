import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";


function Editcategory() {
    const { id } = useParams() //receive
    const navigate = useNavigate()
    const [name, setname] = useState("");
    const [description, setdescription] = useState("");
    const GET_URL = `http://localhost:5000/api/category/getcategory/${id}` //id ki basis mai data get karlia

    useEffect(() => {
        const fetchingcategory = async () => {
            try {
                const response = await axios.get(GET_URL);
                setname(response.data.data.name)
                setdescription(response.data.data.description)
            }
            catch (error) {
                console.log(error)
            }
        }
        fetchingcategory()
    }, [id]);
    // ==========================================update 
    const update_url = `http://localhost:5000/api/category/${id}`
    const handlesubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(update_url,{name,description})
            navigate("/dashboard")
        }
        catch(error){
          console.log(error)
        }

    }
    return (
        <>
            <form onSubmit={handlesubmit} >

                <h1>Updated Form</h1>
                <input type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                />
                <br />
                <input type="text"
                    name="description"
                    value={description}
                    onChange={(e) => setdescription(e.target.value)}
                />
                <br />

                <button type="submit">Update data</button>
                <button type="button" >Cancel</button>
            </form>
        </>
    );

}
export default Editcategory;