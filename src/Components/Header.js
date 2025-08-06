import React from "react";
import "./CSS/Header.css";
import Navbar from "./Navbar";
import Navbar2 from "./Navbar2";

export default function Header() {
  return (
    <div>
      <header className="header">
        <div className="text-center">
          {/* <h1 className='h1'>A<span style={{ display: "inline-block",
              fontSize: "75px",
              position: "relative",
              top: "10px", // pushes it down a little
              color: "#ffc107", }}>j</span>ab Ga
              <span style={{ display: "inline-block",
              fontSize: "75px",
              position: "relative",
              top: "10px", // pushes it down a little
              color: "#ffc107", }}>j</span>
              
              ab</h1> */}
          <h1 className="h1">
            To
            <span
              style={{
                display: "inline-block",
                fontSize: "75px",
                position: "relative",
                top: "10px", // pushes it down a little
                color: "#ffc107", // yellow accent
              }}
            >
              p
            </span>{" "}
            Tr
            <span
              style={{
                display: "inline-block",
                fontSize: "75px",
                position: "relative",
                top: "10px", // pushes it down a little
                color: "#ffc107",
              }}
            >
              e
            </span>
            nd
          </h1>

          <p className="p">the only place for unique content</p>
        </div>
      </header>
      <Navbar2 />
    </div>
  );
}
