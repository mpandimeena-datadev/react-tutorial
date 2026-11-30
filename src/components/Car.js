function Car (props) {
    // const brand = props.brand
    // const color = props.color
    // const {brand, color} = props
    const {brand, color} = props.carInfo
    const text = `I am a ${color} ${brand} Car`;
    return (
        <h2>{text}</h2>
  )
}

export default Car;
 