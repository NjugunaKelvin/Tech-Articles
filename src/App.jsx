import './App.css'
import Card from './components/Card'

function App() {
  return (
    <>
    <div className='landing'>
      <h1 className='text-2xl'>Articles & Blogs</h1>
      <p>These articles and blogs have been written and featured by 
        <a href="https://njuguna-kelvin.netlify.app" target='_blank' className='text-rose-500'> Njuguna Kelvin</a>
      </p>
      <br />
      <hr />
      <Card />
    </div>

    </>
    
  )
}

export default App