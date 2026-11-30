function Header() {
    const myStyle = {
        color: 'red',
        backgroundColor: 'lightblue',
        fontSize: '20px',
        padding: '10px',
        fontFamily: 'Arial, sans-serif'
    }

    return <>
        <h1 style={myStyle}>Hello Styling</h1>
        <p>Add a little style</p>
    </>
}

export default Header
