import React from 'react'

function Cards({item, index, handlClick}) {
    const {image, name, artist, added} = item;


  return (
    <div className='w-64 h-44 p-4 mt-14 bg-gray-200 rounded-md flex gap-4 relative'>
        <div className='w-20 h-20 bg-orange-600 rounded-md overflow-hidden'>
            <img className='w-full h-full object-cover' src={image} alt={name} />
        </div>
        <div className='py-3'>
            <h3 className='text-xl leading-none font-semibold'>{name}</h3>
            <h6 className='text-sm'>{artist}</h6>
        </div>

        <button onClick={() => handlClick(index)} className={`px-4 py-3 whitespace-nowrap ${added === false ? "bg-orange-600" : "bg-gray-500"} text-xs text-white rounded-full absolute bottom-0 left-1/2 -translate-x-[50%] translate-y-[50%]`}>{added === false ? "Add to Favourites" : "Remove Favourites"}</button>
    </div>
  )
}

export default Cards