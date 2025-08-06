import React from "react";
import "./CSS/MainPage.css"; // custom CSS file
import Footer from "./Footer";

export default function MainPage({ newsData }) {
  console.log(newsData);

  const readMore = (url)=>{
    window.open(url)
  }
  // Prevent error if data is null or empty
  if (!newsData || newsData.length === 0) {
    return <p className="text-center mt-3">Loading news...</p>;
  }

  return (
    <div className="container my-4">
      <div className="row g-4">
        {newsData.map((currItem, index) => {
           if(!currItem.urlToImage){
            return null
        } else{
          return(
          <div className="col-md-4" key={index}>
            <div className="card h-100 shadow-sm news-card">
              <img
                src={currItem.urlToImage || "https://via.placeholder.com/400x200"}
                className="card-img-top"
                alt={currItem.title}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{currItem.title}</h5>
                <p className="card-text flex-grow-1">
                  {currItem.description || "No description available."}
                </p>
                <button
                  // href={currItem.urlToImage}
                  onClick={() => readMore(currItem.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-auto read-more-btn"
                >
                  Read More
                </button>
              </div>
            </div>
          </div>
          )
        }
})}
      </div>

      <Footer/>
    </div>
  );
}
