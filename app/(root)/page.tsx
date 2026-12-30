import React from 'react'

// page.tsx is the first thing that renders  when the user visits the site. It is the entry point for the application. It is a good place to put any global state or context providers that you want to be available throughout the app.

import BookList from '@/components/BookList'
import BookOverView from '@/components/BookOverView'
import {sampleBooks} from '@/constants/index'
const Home = () => {
  return (
   <>
      <BookOverView  {...sampleBooks[0]}  />


      <BookList
       title ="latest Books"
       books = {sampleBooks}
       containerClassName = "mt-28" 
      
      />
   </>
  )
}

export default Home
