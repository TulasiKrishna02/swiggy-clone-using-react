import React from "react";
import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <section className="topBarSection">
      <div className="companyTitile">
        <Link to="/" className="link">
          <h2>TULASI</h2>
        </Link>
      </div>
      <div className="searchBar">
        <input type="text" placeholder="search..." />
      </div>
      <div className="userAuth">LOGIN / SIGNUP</div>
    </section>
  );
};

export default TopBar;

