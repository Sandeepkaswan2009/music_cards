import React from 'react'

function Navbar({data}) {
  return (
    <div className='w-full px-10 py-3 flex justify-between items-center'>
        <h3>Orange</h3>
        <div className='flex px-4 py-2 bg-orange-600 text-white text-sm rounded-full flex gap-3'>
            <h3>Favourites</h3>
            <h4>{data.filter(item => item.added).length}</h4>
        </div>
    </div>
  )
}

export default Navbar