 import React, { useState } from "react";


export default function TextForm(props) {

  const [text, setText] = useState("Enter text here");
  const [mode, setMode] = useState("light");

  const [myStyle, setMyStyle] = useState({
    color: "black",
    backgroundColor: "white"
  });

  // 🔔 Alert state
  const [alert, setAlert] = useState(null);

  // 🔔 Show Alert function
  const showAlert = (msg, type) => {
    setAlert({ msg: msg, type: type });

    setTimeout(() => {
      setAlert(null);
    }, 2000);
  };

  // 🌙 Dark Mode
  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      setMyStyle({ color: "white", backgroundColor: "#042743" });
      document.body.style.backgroundColor = "#042743";
      showAlert("Dark mode enabled", "success");
    } else {
      setMode("light");
      setMyStyle({ color: "black", backgroundColor: "white" });
      document.body.style.backgroundColor = "white";
      showAlert("Light mode enabled", "success");
    }
  };

  const handleUpClick = () => {
    setText(text.toUpperCase());
    showAlert("Converted to Uppercase", "success");
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
    showAlert("Converted to Lowercase", "success");
  };

  const handleClearClick = () => {
    setText("");
    showAlert("Text cleared", "danger");
  };

  const handleCopyClick = () => {
    navigator.clipboard.writeText(text);
    showAlert("Text copied to clipboard", "success");
  };

  const handleExtraSpaces = () => {
    setText(text.split(/\s+/).join(" "));
    showAlert("Extra spaces removed", "warning");
  };

  const handleOnChange = (e) => {
    setText(e.target.value);
  };

  return (
    <>
      {/* 🔔 Alert */}
      <Alert alert={alert} />

      <div className="container my-3" style={myStyle}>
        <h1>{props.heading}</h1>

        <button className="btn btn-secondary mb-3" onClick={toggleMode}>
          Enable {mode === "light" ? "Dark" : "Light"} Mode
        </button>

        <textarea
          className="form-control mb-3"
          style={myStyle}
          rows="8"
          value={text}
          onChange={handleOnChange}
        ></textarea>

        <button className="btn btn-primary mx-1" onClick={handleUpClick}>Uppercase</button>
        <button className="btn btn-primary mx-1" onClick={handleLoClick}>Lowercase</button>
        <button className="btn btn-danger mx-1" onClick={handleClearClick}>Clear</button>
        <button className="btn btn-success mx-1" onClick={handleCopyClick}>Copy</button>
        <button className="btn btn-warning mx-1" onClick={handleExtraSpaces}>Remove Spaces</button>
      </div>
    </>
  );
}