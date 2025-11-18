
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Layout from './Pages/Layout'
import Dashboard from './Pages/Dashboard'
import WriteArticle from './Pages/WriteArticle'
import  BlogTitles from './Pages/BlogTitles'
import GenerateImages from './Pages/GenerateImages'
import RemoveBackground from './Pages/RemoveBackground'
import RemoveObject from './Pages/RemoveObject'
import ReviewResume from './Pages/ReviewResume'
import Community from './Pages/Community'
import generateimages from './Pages/GenerateImages'
import { useAuth } from '@clerk/clerk-react'
import { useEffect } from 'react'



function App() {

  const {getToken} = useAuth()
  useEffect(()=>{
  getToken().then((token)=> console.log(token));
  },[])
  

  return (
    <>
        <Routes >

            <Route path='/' element={<Home/>}/>
            <Route path='/ai' element={<Layout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path='write-article' element={<WriteArticle/>}/>
             <Route path='blog-titles' element={<BlogTitles/>}/>
             <Route path="generate-images" element={<GenerateImages/>} />
             <Route path="/ai/remove-bg" element={<RemoveBackground />} />
             <Route path="/ai/remove-object" element={<RemoveObject />} />
             <Route path="/ai/review-resume" element={<ReviewResume />} />
             <Route path='community' element={<Community/>}/>





            </Route>

        </Routes>
    </>
  )
}

export default App
