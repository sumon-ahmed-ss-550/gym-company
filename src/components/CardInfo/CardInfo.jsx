import React, { use } from "react";
import Card from "../card/Card";

const CardInfo = ({ companyInformation }) => {
  const information = use(companyInformation);
  return (
    <div>
      <h2>Welcome to my gym company</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {information.map((info) => (
          <Card info={info}></Card>
        ))}
      </div>
    </div>
  );
};

export default CardInfo;
