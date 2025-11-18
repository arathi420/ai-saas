import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useClerk , UserButton, useUser} from '@clerk/clerk-react'




const Navbar = () => {
           const navigate = useNavigate()
           const {user} = useUser()
          const { openSignIn } = useClerk()
          




  return (
    <div className='fixed z-5 w-full background-blur-2xl flex justify-between item-center py-3 px-4
    sm:px-20 xl:px-32 cursor-pointer'>
        <img src="https://www.designmantic.com/blog/wp-content/uploads/2023/02/AI-Logo-Makers-2.jpg" alt=""
         className=' w-30 sm:w-44 cursor-pointer'
        onClick={()=>navigate('/')} />

    {
        user ? <UserButton/>
         :
         (
            <button onClick={ openSignIn } className='flex item-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-9 py-2.5'>
            Get Started <ArrowRight className='w-2 h-2'/></button>

        )
    }



        

      
    </div>
  )
}

export default Navbar
