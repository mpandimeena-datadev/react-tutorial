import React from 'react';

class Apple extends React.Component {
    render() {
        const {appleInfo} = this.props
        const {type, color} = appleInfo
        const text = `I am a ${color} ${type}`;
        return (
            <h2>Hi, I'm an Apple</h2>
        );
    }               
}

export default Apple
