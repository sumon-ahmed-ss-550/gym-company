import React from "react";
import man from "/src/assets/man.png";

const Card = ({ info }) => {
  console.log(info);
  return (
    <div className="border rounded-xl">
      <div className="cardHeader">
        <img className="rounded-t-xl" src={man} alt="Image is not found" />
      </div>

      <div className="px-6 py-3">
        <div className="cardBody">
          <p>Build muscle and improve strength with professional trainers</p>
          <h2>Trainer : {info.trainer}</h2>
          <h2>Duration : {info.duration}</h2>
          <h2>Category : {info.category}</h2>
        </div>

        <div className="cardFooter">
          <span>{info.price}</span>
          <button className="btn btn-primary">Join Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
