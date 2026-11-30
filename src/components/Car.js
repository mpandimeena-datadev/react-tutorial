function Car (props) {
    // const brand = props.brand
    // const color = props.color
    // const {brand, color} = props
    const {carInfo} = props
    const {brand, color} = carInfo
    // const text = `I am a ${color} ${brand} Car`;
    const text = `Hi, I am a ${color} ${brand} Car`;
    return (
        <h2>{text}</h2>
    )
}

export default Car
