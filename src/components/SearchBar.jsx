import React from 'react'

const SearchBar = ({searchTerm,setSearchTerm}) => {
  return (
    <div className='border flex justify-between items-center p-2'>
        <h2>Search Tasks</h2>
        <input type="text" 
        className='border py-1 px-1'
        placeholder='Search you tasks...'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        />
    </div>
  )
}

export default SearchBar