import './App.css'

function App() {


  return (
    <>
      <h1>Vite + React</h1>
      <h2>I am new here</h2>
      <Person></Person>
      <Friends></Friends>
    </>
  )
}
 
function Person(){
  const age=26;
  return (
    <div>
      <h3>Name: Prodip</h3>
    <h4>Age: {age}</h4>
    </div>
    
  )
}
function Friends(){
  return(
    <div>
      <h3>A</h3>
      <h3>B</h3>
      <h3>C</h3>
      <h3>D</h3>

    </div>
  )
}
export default App
