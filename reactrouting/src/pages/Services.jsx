import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Services() {
  const data = useLoaderData();
  console.log("Services loader data:", data);   
  if (!data) {
    return <div>Loading...</div>;
  }
  

  const [countryMaster,setCountryMaster]=useState([])
  const [currentCountry,setCurrentCountry]=useState(null)
  const [countryState,setCountryState]=useState(null)

 

    const getByCountryAPI = async(countryId) => {
        try {
            const res=await fetch(`https://countriesnow.space/api/v0.1/countries/positions`);
            const data=await res.json();
            console.log("Country data:", data.data);
            setCountryMaster(data.data);
        } catch (error) {
            console.log("Error fetching country data:", error);   
        }
    }
    const getByStateCountryAPI = async(countryId) => {
        try {
            const res=await fetch(`https://countriesnow.space/api/v0.1/countries/states`);
            const data=await res.json();
            console.log("Country data:", data.data);
            setCountryMaster(data.data);
        } catch (error) {
            console.log("Error fetching country data:", error);   
        }
    }
useEffect(() => {
getByCountryAPI()
},[])
  return (
    <>
      <h1>Services Page</h1>
      <p>Welcome to the Services page!</p>
      {/* {data && data?.map((product) => (
        <div key={product.id}>  
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p>Price: ${product.price}</p>
        <hr />
        </div>
        ))
        } */}
        <select onChange={(e)=>{
            console.log("Selected country:", e.target.value);
        //    getStateByCountryAPI(e.target.value)
            setCurrentCountry(e.target.value)               
            
        }} name="country" id="country">
        <option value="">Select Country</option>
        {countryMaster.length && countryMaster.map((c) => (   
            <option key={c.name} value={c.name}>
                {c.name}
            </option>
            ))}
        </select>
        <h1>{currentCountry}</h1>
    </>
  );
}

export default Services;
