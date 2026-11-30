import Car from './Car';
import Apple from './Apple';

function Garage () {
    const brand = 'Suzuki'
    const color = 'Red'
    const carInfo = {brand: "Suzuki", color: "Red"}
    return (
    <>
      <h1>Who lives inside my Garage?</h1>
      <Car brand={brand} color={color}/>
      <Apple/>
    </>
  )
} 

export default Garage;
