import React from 'react';

class Apple extends React.Component {
    render() {
        const {appleInfo} = this.props
        return (
            <h2>Hi, I'm an Apple</h2>
        );
    }               
}

export default Apple
