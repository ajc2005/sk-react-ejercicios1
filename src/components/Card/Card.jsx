import "./card.css";

const Card = ({ cardTitle }) => {
  return (
    <>
      <img src="https://picsum.photos/200/300" alt="Stock Image"/>
      <h3>{cardTitle}</h3>
    </>
  )
}

export default Card