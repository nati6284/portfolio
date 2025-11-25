import React from "react";
import { Heading } from "../common/Heading";
import { services } from "../data/dummydata";

export const Services = () => {
  return (
    <>
      <section className="services">
        <div className="conatiner">
          <Heading title="Services" />
          <div className="content grid3">
            {services.map((item, i) => (
              <div className="box">
                <i>{item.icon}</i>
                <i>{item.title}</i>
                <i>{item.desc}</i>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
