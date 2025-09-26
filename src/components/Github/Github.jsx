import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import sachin from './../../assets/sachin_photo1.jpg'

function Github() {
    
  const data = useLoaderData()
  /*const [data, setData] = useState ([])  // dafault value empty array
    useEffect( () => {
        fetch('https://api.github.com/users/SachinRawal89')
        .then(response => response.json())
        .then(data => {
            console.log(data);
            setData(data)          
        })
    }, []) */

  return (
    <div className='text-center bg-amber-500 text-black text-3xl'>
      <span> Github Followers: {data.followers}</span>
      <img 
      className='py-2 px-4 border-2'
      src = {sachin} alt="Git picture" width={250} height={250} />
    </div> 
  )
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch ('https://api.github.com/users/SachinRawal89')
    return response.json()
}
