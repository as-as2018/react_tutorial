import React, { useEffect, useState } from 'react'
import { Button } from '../Button';

function UseEffectEx() {
  const [count, setCount] =   useState(0);
  const [countryMaster, setCountryMaster] = useState([])
  const [stateMaster, setstateMaster] = useState([])
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [selectedState, setSelectedState] = useState(null)


  useEffect(() => {
    console.log("Component mounted");
    // Fetch country data
    fetch("https://countriesnow.space/api/v0.1/countries/positions")
      .then((res) => res.json())
      .then((data) =>{
        console.log('Countries', data.data);
        setCountryMaster(data.data);
      });

    return () => {
      console.log("Component unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("Component updated");
    fetch(`https://countriesnow.space/api/v0.1/countries/states`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ country: selectedCountry }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('Selected Country Data', data);
        setstateMaster(data.data.states);
      });
  }, [selectedCountry]);

//   rerender on every changes
  useEffect(() => {
    console.log("Component rerender on every changes");
  });

  return (
    <div>
      <h1>Count: {count}</h1>
      
      <Button
        text="Increment"
        click={() => setCount(count + 1)}
        cssClass="bg-blue-500 text-white p-2 rounded cursor-pointer"
      />

      <h1>country Master :{selectedCountry}</h1>
      <select className='border p-2 rounded' value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
        {countryMaster.map((country) => (
            <option key={country.iso2} value={country.name}>
            {country.name}
          </option>
        ))}
      </select>
      
        <h1>State Master :{selectedState}</h1>
      <select className='border p-2 rounded' value={selectedState} onChange={(e) => setSelectedState(e.target.value)}>
        {stateMaster.map((state) => (
          <option key={state.iso2} value={state.name}>
            {state.name}
          </option>
        ))}
      </select>

    </div>
  );
}

export default UseEffectEx