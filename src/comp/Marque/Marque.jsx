import React from "react";
import "./Marque.scss";

const Marque = () => {
  return (
    <div className="marque-parent">
      <div className="marque-cont">
        <div className="marque-track">
          {[1, 2].map((item) => (
            <span className="marque-text" key={item}>
              Important notice ★ Click here to view latest news. ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marque;