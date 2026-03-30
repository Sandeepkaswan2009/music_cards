import React, { useState } from 'react'
import Cards from './components/Cards'
import Navbar from './components/Navbar'

function App() {
  const data = [
    { image: 'https://images.unsplash.com/photo-1774249421923-d0c5a3555d53?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: "One Day", artist: "Luka", added: false },
    { image: 'https://images.unsplash.com/photo-1717360564258-f6a9e4bc308c?q=80&w=1019&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: "Shadows", artist: "Ric69", added: false },
    { image: 'https://images.unsplash.com/photo-1766810529436-e443c07312e2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: "Into the west", artist: "Big Boots", added: false },
    { image: 'https://images.unsplash.com/photo-1774112168823-63b5842067a1?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: "The Opertunity", artist: "Jing Sang", added: false },
    { image: 'https://images.unsplash.com/photo-1772306105101-9662141cba4c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: "Name Me", artist: "Heugi", added: false },
  ];

  const [val, setVal] = useState(data);

  const handlClick = (index) =>{
      setVal((prev) =>{
        return prev.map((item, itemindex)=> {
          if(itemindex === index) return {...item, added: !item.added};
          return item;
        })
      })
  }


return (
  <div className='w-full h-screen bg-gray-300'>
    <Navbar data ={val} />

    <div className='px-20 flex gap-10 mt-10 flex-wrap'>
      {val.map((item, index) => {
        return <div key={index}>
          <Cards key={index} item={item} index={index} handlClick = {handlClick} />
        </div>
      })}
    </div>
  </div>
)

}
export default App