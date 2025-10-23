import React, { useState } from 'react'

const Counter = () => {

    const [count, setCount] = useState(0);

    // increment button
    const incriment = ()=>{
        setCount(count + 1);
    }


    // decrement button
    const decriment = ()=>{
        if(count > 0){
            setCount(count - 1);
        }
    }


    // reset button
    const reset = ()=>{
        setCount(0);
    }


  return (
    <div className='min-h-screen bg-black flex justify-center items-center'>
        <div className='bg-[#ffffff] p-6 rounded-lg shadow-md text-center'>
            <h1 className='text-2xl font-bold mb-4 text-gray-800'>Counter App</h1>
            <p className='text-xl text-gray-600 mb-6'>Count: {count}</p>
            
            <div className='flex space-x-4'>
                {/* increment button*/}
                <button onClick={incriment} className='px-4 py-2 bg-green-500 text-white font-semibold
                 rounded-lg hover:bg-green-600 transition'>Increase</button>


                 {/* decrement button*/}
                <button onClick={decriment} className='px-4 py-2 bg-red-500 text-white font-semibold
                 rounded-lg hover:bg-red-700 transition'>Decrease</button>

                 {/* reset button*/}
                <button onClick={reset} className='px-4 py-2 bg-gray-500 text-white font-semibold
                 rounded-lg hover:bg-gray-700 transition'>Reset</button>
            </div>
        </div>
    </div>
  )
}

export default Counter