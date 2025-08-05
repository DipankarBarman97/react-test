import React from "react";

const PageHeader = ({ title, subTitle }) => {
  return (
    <section className="page-header">
      <div className="overlay">
        <h1>{title}</h1>
        <h3>{subTitle}</h3>
      </div>
    </section>
  );
};

export default PageHeader;
