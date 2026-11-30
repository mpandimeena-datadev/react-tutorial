import Car from './Car';
import Apple from './Apple';

function Garage () {
    // const brand = 'Suzuki'
    // const color = 'Red'
    const carInfo = {brand: "Suzuki", color: "Red"}
    const appleInfo = {brand: "Apple", color: "Green"}
    return (
    <>
      <h1>Who lives inside my Garage?</h1>
      {/* <Car brand={brand} color={color}/> */}
      <Car carInfo={carInfo}/>
      <Apple/>
    </>
  )
} 

export default Garage
