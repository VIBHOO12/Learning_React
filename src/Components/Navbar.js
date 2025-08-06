import React, { Component } from "react";

class Navbar extends Component {
  state = {
    currentDateTime: "",
  };

  componentDidMount() {
    this.updateDateTime(); // Initial call

    // Update every second
    this.timer = setInterval(this.updateDateTime, 1000);
  }

  componentWillUnmount() {
    // Clear timer when component is removed
    clearInterval(this.timer);
  }

  updateDateTime = () => {
    const now = new Date();
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    };
    const formattedDateTime = now.toLocaleDateString("en-US", options);
    this.setState({ currentDateTime: formattedDateTime });
  };

  render() {
    return (
      <div>
        <nav className="navbar navbar-expand-lg bg-dark">
          <div className="container-fluid">
            <a className="navbar-brand text-white fs-6" href="#"
            style={{ marginLeft: "100px",fontFamily: "Courier New, monospace",fontSize: "24px",
    fontStyle: "italic",
    fontWeight: "bold", }}>
              {this.state.currentDateTime}
            </a>
          </div>
        </nav>
      </div>
    );
  }
}

export default Navbar;
