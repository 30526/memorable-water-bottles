import { Suspense } from 'react'
import './App.css'
import Bottles from './components/bottles/Bottles'
function App() {
  const bottlesPromise = fetch('../public/bottles.json').then(res => res.json())
  return (
    <>
      <h1>Buy Awesome Water Bottle</h1>
      <Suspense fallback={<h3>Bottles are loading</h3>}>
        <Bottles

          bottlesPromise={bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
