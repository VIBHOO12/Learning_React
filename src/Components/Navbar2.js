import React, { Component, useEffect, useState } from "react";
import "./CSS/Nav2.css";
import MainPage from "./MainPage";

export default function Navbar2() {
  const [search, setSearch] = useState("india");
  // const API_KEY = "44332986c35d402ea43ca1666be97a0a";
  const API_KEY = "841148b68c6c4f318b650f2be8e42787";
  const [newsData, setNewsData] = useState(null);


  const [darkMode, setDarkMode] = useState(false);
  const getData = async () => {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`
    );
    const jsonData = await response.json();
    console.log(jsonData.articles);
    setNewsData(jsonData.articles);
  };

  useEffect(() => {
    getData();
  }, []);


  // dark
useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}, [darkMode]);
  const handleInput = (e) => {
    console.log(e.target.value);
    setSearch(e.target.value);
  };

  const uesrInput = (event) => {
    // setSearch(event.target.value);
    const category = event.target.value;
    setSearch(category);
    getData(category);
  };

  const [subscribed, setSubscribed] = useState(false);

const handleSubscribe = () => {
  setSubscribed(!subscribed);
};
  // 🔹 When category button clicked
  // const handleCategory = (category) => {
  //   setSearch(category); // This will automatically trigger useEffect -> getData
  // };
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg">
        <div className="nav-links text-white">
          <button onClick={uesrInput} value="sports">
            Sports
          </button>
          <button onClick={uesrInput} value="education">
            Education
          </button>
          <button onClick={uesrInput} value="politics">
            Politics
          </button>
          <button onClick={uesrInput} value="entertainment">
            Entertainment
          </button>
          <button onClick={uesrInput} value="health">
            Health
          </button>
          <button onClick={uesrInput} value="fitness">
            Fitness
          </button>
        </div>

        {/* right section */}
        <div className="nav-links2 text-white">
          <button className={`btn btn-sm ${darkMode ? "btn-dark" : "btn-outline-light"}`} onClick={() => setDarkMode(!darkMode)}>
            <i className="fas fa-adjust"></i>
          </button>

          <div className="d-flex me-3">
            <input
              value={search}
              type="text"
              placeholder="Search..."
              className="form-control form-control-sm me-2"
              style={{ width: "150px" }}
              onChange={handleInput}
            />
            <button className="btn btn-sm btn-outline-light" onClick={getData}>
              <i className="fas fa-search"></i>
            </button>
          </div>

          <div className="bg-danger">
         
            <i className="fas fa-bell bell"></i>
           
            <button
  className={`btn btn-sm px-3 subscribe-btn ${subscribed ? "subscribed-btn" : ""}`}
  onClick={handleSubscribe}
>
  {subscribed ? "Subscribed" : "Subscribe"}
</button>
          </div>
        </div>

        {/* right section */}
{/* <div className={`nav-links2 text-white ${darkMode ? "bg-dark" : ""}`}>
  <button
  className="btn btn-sm btn-outline-light"
  onClick={() => setDarkMode(!darkMode)}
>
  <i className="fas fa-adjust"></i>
</button>

  <div className="d-flex me-3">
    <input
      value={search}
      type="text"
      placeholder="Search..."
      className={`form-control form-control-sm me-2 ${darkMode ? "bg-dark text-white border-light" : ""}`}
      style={{ width: "150px" }}
      onChange={handleInput}
    />
    <button className="btn btn-sm btn-outline-light" onClick={getData}>
      <i className="fas fa-search"></i>
    </button>
  </div>

  <div className="bg-danger">
 
    <i className="fas fa-bell"></i>
  
    <button className="btn btn-sm px-3 subscribe-btn">Subscribe</button>
  </div>
</div> */}

      </nav>

      <MainPage newsData={newsData} />
    </div>
  );
}
