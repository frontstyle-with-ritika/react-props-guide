import {useRef , forwardRef} from 'react';

//Tnput component that accept the ref prop

const CustomInput = forwardRef(({label , placeholder , className},ref) => {
  return (
    <div className='mb-4'>
      <label className='block text-gray-700 font-medium mb-2'>{label}</label>
      <input
      ref = {ref}
      type='text'
      placeholder={placeholder}
      className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus-ring-blue-500 ${className}`}/>
    </div>
  )
})

CustomInput.displayName = 'CustomInput'

export default function RefProps() {
  const inputRef = useRef(null)
  const secondInputRef = useRef(null)

  const focusInput = () => {
    inputRef.current?.focus();
  }

  const getInputValue = () => {
    if(inputRef.current){
      alert(`Input value: ${inputRef.current.value}`)
    }
  }
  const clearInputValue = () => {
    if(inputRef.current){
      inputRef.current.value = ''
      inputRef.current.focus()
    }
  }

  const focusSecondInput = () => {
    secondInputRef.current?.focus();
  }

  return (
    <section className='p-8 bg-white rounder-xl shadow-lg'>
      <h2 className='text-3xl font-bold mb-4 text-gray-800'>Ref Props</h2>
      <p className='text-gray-600 mb-6'> Refs provide a way to access DOM nodes or React elements directly. Use{" "}
        <code className='bg-gray-100 px-2 py-1 rounded text-sm'>
          forwardRef
        </code>{" "}
         to pass refs to child components.
      </p>
      <div className="space-y-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Try it out!</h3>

          <CustomInput
          ref = {inputRef}
          label= "First Input with ref"
          placeholder = "Type Something"
          />
          <CustomInput
          ref = {secondInputRef}
          label= "Second Input with ref"
          placeholder = "Type Something else..."
          />
          <div
          className='flex flex-wrap gap-3 mt-4'
          >
            <button className='px-4 py-2 bg-blue-400  border-r-3 border-blue-800 text-white rounded-lg hover:bg-blue-600 transition'
            onClick={focusInput}>Focus First Input</button>
            <button className='px-4 py-2 bg-purple-400 border-r-3 border-purple-800 text-white rounded-lg hover:bg-purple-600 transition'
            onClick={focusSecondInput}>Focus second Input</button>
            <button className='px-4 py-2 bg-green-400 border-r-3 border-green-800 text-white rounded-lg hover:bg-green-600 transition'
            onClick={getInputValue}>Get First Input</button>
            <button className='px-4 py-2 bg-red-400  border-r-3 border-red-800 text-white rounded-lg hover:bg-red-600 transition'
            onClick={clearInputValue}> Clear First Input</button>
          </div>
        </div>

         <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
          <h4 className="font-semibold text-gray-800 mb-2">
            When to use refs:
          </h4>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Managing focus, text selection, or media playback</li>
            <li>Triggering imperative animations</li>
            <li>Integrating with third-party DOM libraries</li>
            <li>Accessing DOM measurements (scroll position, element size)</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

