import React, { useState } from "react";
import Alert from "./components/Alert";


export default function App(props) {

  // 🔔 Alert state
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    });

    // auto hide after 2 sec
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  // 🔥 Text state
  const [text, setText] = useState("Enter text here");

  // 🌙 Dark mode state
  const [mode, setMode] = useState("light");

  // 🎨 Style state
  const [myStyle, setMyStyle] = useState({
    color: "black",
    backgroundColor: "white"
  });

  // 🌙 Toggle Dark Mode
  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      setMyStyle({
        color: "white",
        backgroundColor: "#042743"
        
      });
      document.body.style.backgroundColor = "#042743";
      showAlert("Dark mode enabled", "success");
      document.title='Textutils-Dark mode enabled'
      
    } else {
      setMode("light");
      setMyStyle({
        color: "black",
        backgroundColor: "white"
      });
      document.body.style.backgroundColor = "white";
      showAlert("Light mode enabled", "success");
      document.title='Textutils-Light mode'
    }
  };

  // 🔠 Uppercase
  const handleUpClick = () => {
    setText(text.toUpperCase());
    showAlert("Converted to Uppercase", "success");
    document.title='Textutils-Uppercase'
  };

  // 🔡 Lowercase
  const handleLoClick = () => {
    setText(text.toLowerCase());
    showAlert("Converted to Lowercase", "success");
    document.title='Textutils-Lowercase'
    
  };

  // 🧹 Clear
  const handleClearClick = () => {
    setText("");
    showAlert("Text cleared", "danger");
    document.title='Textutils-Clear'
  };

  // 📋 Copy
  const handleCopyClick = () => {
    navigator.clipboard.writeText(text);
    showAlert("Text copied to clipboard", "success");
    document.title='Textutils-Copy'
  };

  // ✂ Remove extra spaces
  const handleExtraSpaces = () => {
    setText(text.split(/\s+/).join(" "));
    showAlert("Extra spaces removed", "warning");
    document.title='Textutils-Remove extra spaces'
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      {/* 🔔 Alert */}
      <Alert alert={alert} />

      <div className="container my-3" style={myStyle}>
        <h1>TextUtils</h1>
        
        

        <button className="btn btn-secondary mb-3" onClick={toggleMode}>
          Enable {mode === "light" ? "Dark" : "Light"} Mode
        </button>
     

        <textarea
          className="form-control mb-3"
          style={myStyle}
          value={text}
          onChange={handleOnChange}
          rows="8"
        ></textarea>

        <button className="btn btn-primary mx-1" onClick={handleUpClick}>Uppercase</button>
        <button className="btn btn-primary mx-1" onClick={handleLoClick}>Lowercase</button>
        <button className="btn btn-danger mx-1" onClick={handleClearClick}>Clear</button>
        <button className="btn btn-success mx-1" onClick={handleCopyClick}>Copy</button>
        <button className="btn btn-warning mx-1" onClick={handleExtraSpaces}>Remove Spaces</button>
      </div>

      <div className="container my-3" style={myStyle}>
        <h2>Your Text Summary</h2>
        <p>
          {text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length} words
          and {text.length} characters
        </p>
        <p>{(0.008 * (text.trim() ? text.trim().split(/\s+/).length : 0)).toFixed(2)} Minutes read</p>
        <h3>Preview</h3>
        <p>{text.length > 0 ? text : "Nothing to preview"}</p>
      </div>
     
    </>
  );
}
