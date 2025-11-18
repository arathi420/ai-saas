import React from 'react'


const Hero = () => {
  return (
      
 <div className="flex justify-center items-center h-screen text-center bg-gradient-to-r from-pink-100 to-blue-100">
      <div className="max-w-xl px-4">
        
        <h1 className="text-3xl font-bold mb-4 text-gray-900">
          Create amazing content with <span className="text-blue-600">AI tools</span>
        </h1>
        
        <p className="text-lg text-gray-700 mb-6">
          Transform your content creation with our suite of premium AI tools.
          Write articles, generate images, and enhance your workflow.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Start Creating Now
          </button>
          <button className="bg-white text-gray-800 px-6 py-3 rounded-lg font-semibold border hover:bg-gray-100 transition">
            Watch Demo
          </button>
        </div>

        {/* Trusted section */}
        <div className="flex items-center justify-center gap-3">
          {/* Images */}
          <div className="flex -space-x-3">
            <img src="https://ebizfiling.com/wp-content/uploads/2017/12/images_20-3.jpg" alt="User 1" className="w-8 h-8 rounded-full border-2 border-white" />
            <img src="https://www.startupdonut.co.uk/sites/default/files/styles/landing_pages_lists/public/production/image/qasinglemembercompanies_167545406.jpg?itok=jvqKDKbw" alt="User 2" className="w-8 h-8 rounded-full border-2 border-white" />
            <img src="https://media.istockphoto.com/id/1443543154/photo/smiling-mature-woman-standing-in-a-park-outdoors-in-the-summertime.jpg?s=612x612&w=0&k=20&c=HOHi2rD00zuWrQswFIlOzxjJOiB0XKHfEPZXKBm51kE=" alt="User 3" className="w-8 h-8 rounded-full border-2 border-white" />
            <img src="https://media.istockphoto.com/id/1078084172/photo/business-woman-portrait-outdoors.jpg?s=612x612&w=0&k=20&c=5EZG6JIsWMhc7MXqHmFDgegZDMjS6BSOP7BNUZq5cuc=" alt="User 4" className="w-8 h-8 rounded-full border-2 border-white" />
          </div>
          
          {/* Text */}
          <span className="text-gray-600 text-sm">Trusted by 10k+ people</span>
        </div>

      </div>
    </div>

   
   
    




    
  )
}

export default Hero
