import React from 'react'

const About = (info) => {
    let card={
        position:"absolute",
        top:"100px",
        left:"20px",
        width:"140px",
        textAlign:"center",
        border:"1px solid black",
        padding:"10px",
        boxShadow:"2px 2px 10px"
    }
  return (
    <>
        <div style={card}>
            <img src={info.img} style={{width:"140px"}} />
            <p><b>{info.title}</b></p>
            <p><button>BUY</button></p>
        </div>
    </>
  )
}

export default About;