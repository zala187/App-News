import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import NewsBoard from './Components/NewsBoard/NewsBoard'
import NewsItem from './Components/NewsItem/NewsItem'

const App = () => {
  const [category , setCategory] = useState("general");
  return (
    <div>
      <Navbar setCategory={setCategory}/>
      <NewsBoard category={category}/>
     
    
    </div>
  )
}

export default App
