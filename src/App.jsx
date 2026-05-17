import React, { Suspense } from 'react'
import Weather from './components/Weather/Weather.jsx'

const App = () => {
  return (
    <div className='app'>
      <Suspense fallback={<Loading />}>
        <Weather />
      </Suspense>
      
    </div>
  )
}

function Loading() {
  return <h2>🌀 Loading...</h2>;
}

export default App
