import React, {Component} from "react";
import "./App.css";

class ColorChanger extends Component{
  constructor(props){
  super(props);
  this.state = {
    color: "#b98282ff",
  };
}

 changeColor =  (newColor) => {
  this.setState({ color: newColor });
 };

 randomColor = () => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6 ; i++ ){
    color += letters[Math.floor(Math.random() * 16 )];
  }
  this.setState({color});
 };

 render(){
  const {color} = this.state;
  return(
    <>
    <div 
    style={{
      background: color,
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      transition: "background-color 0.5s ease",
    }}
    >
<div className="backgro">
      <h1 style={{ color: "white" , marginBottom: "20px" }}>Color Changer App</h1>

      <p style={{marginBottom: "20px"}}>Current Color: {color}</p>

      <div className="buttons" style={{ display: "flex", gap:"10px"}}>
        <button onClick={() => this.changeColor("#bb442aff")} style={{padding:"10px 20px", cursor: "pointer", border:"none", borderRadius: "5px" }}> Red</button>
        <button onClick={() => this.changeColor("#4059c6ff")} style={{padding:"10px 20px", cursor: "pointer", border:"none", borderRadius: "5px" }} >blue</button>
        <button onClick={() => this.randomColor()} style={{padding:"10px 20px", cursor: "pointer", border:"none", borderRadius: "5px" }} > Random</button>


      </div>

    </div>
    </div>
    </>
  );
 }
  
}

export default ColorChanger;