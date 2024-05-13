import React, { useState } from 'react'

function SearchBar(props) {
    const [query, setQuery] = useState("");

    function onQueryChange(e) {
        const value = e.target.value;
        let filtered = []
        let reg = new RegExp(query); 
        setQuery(value);
        if (value == "") {
            props.filtered(null)
        } else {
            filtered = props.array.filter((element) => reg.test(element[props.arg[0]]));
            props.filtered(filtered); 
        }
    }

  return (
    <header className='m-auto text-center'>
        <input type="search" name="search" id="" placeholder={props.text} className='bg-primary-bg p-2 rounded my-2 w-[50%] text-center text-white' onChange={onQueryChange} value={query}/>
    </header> 
  )
}

export default SearchBar