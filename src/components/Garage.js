import Car from './Car';
import Apple from './Apple';

function Garage () {
    const isDoorOpened = false
    // const brand = 'Suzuki'
    // const color = 'Red'
    const carInfo = {brand: "Suzuki", color: "Red"}
    // const carInfo = {}
    const appleInfo = {type: "Fuji", color: "Green"}
    const carList = [
        {brand: "Suzuki", color: "Red"},
        {brand: "Toyota", color: "Blue"},
        {brand: "Honda", color: "Black"}
    ]
    const showCarInfo = carInfo.brand && carInfo.color
    
    return (
    <>
        <h1>Who lives inside my Garage?</h1>
        {/* <Car brand={brand} color={color}/> */}
        {showCarInfo ? <Car carInfo={carInfo} /> : null}
        {/* {showCarInfo && <Car carInfo={carInfo} /> } */}
        <Apple appleInfo={appleInfo} />
        {isDoorOpened ? <h2>Garage door is opened</h2> : <h2>Garage door is closed</h2>}
        <ul>
            {carList.map((car, index) => (
                <li key={index}>
                    <Car carInfo={car} />
                </li>
            ))}
        </ul>
    </>
    )
} 

export default Garage
