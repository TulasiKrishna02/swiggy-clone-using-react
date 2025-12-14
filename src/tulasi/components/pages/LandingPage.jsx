import React from "react";
import TopBar from "../TopBar";
import ItemsDisplay from "../ItemsDisplay";
import Chains from "../Chains";
import FirmCollections from "../FirmCollections";
import ProductMenu from "../ProductMenu";

const LandingPage = () => {
  return (
    <div>
      <TopBar />
      <div className="landingSection">
        <ItemsDisplay />
        <Chains />
        <FirmCollections />
      </div>
    </div>
  );
};

export default LandingPage;
