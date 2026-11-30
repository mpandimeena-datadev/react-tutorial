import React from 'react';

class Apple extends React.Component {
    render() {
        const {appleInfo} = this.props
        const {type, color} = appleInfo
        const text = `I am a ${color} ${type} Apple`;
        return (
            <h2>{text}</h2>
        );
    }               
}

export default Apple
