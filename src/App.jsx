import Botoncito from './components/Botoncito/Botoncito'
import Card from './components/Card/Card'

function App() {

  return (
    <>
      <Botoncito  btnText={"btn1"}/>
      <Botoncito btnText={"btn2"} />
      <Card cardTitle={"card1"} />
      <Card cardTitle={"card2"} />
    </>
  )
}

export default App
