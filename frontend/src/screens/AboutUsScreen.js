import React from 'react';
import { Helmet } from 'react-helmet-async';

const AboutUs = () => {
  return (
    <div className="AboutUsContainer">
      <Helmet>
        <title>About Us</title>
      </Helmet>
      <h1>About Us</h1>
      <div className="AboutUs">
        <p>
          <h6 className="summery">
            We are a dedicated and passionate team of software developers driven by curiosity, creativity, and continuous growth. We enjoy challenging ourselves, learning new technologies, and building impactful digital solutions that solve real-world problems.
          </h6>
        </p>

        <p>
          <h6 className="summery">
            Our expertise spans Full-Stack, Backend, and Frontend development, with strong proficiency in React.js, Node.js, Express, JavaScript, MongoDB, and Java. We focus on building scalable, user-friendly, and high-performance applications with clean and maintainable code.
          </h6>
        </p>

        <p>
          <h6 className="summery">
            This project represents our commitment to quality and collaboration. Through teamwork and hands-on development, we strengthened our technical skills while creating a modern and versatile platform designed to serve a wide range of users.
          </h6>
        </p>
      </div>
      <h3>Contact Us</h3>
      <ul className="ContactList">
        <li>Email: contact@markethub.com</li>
        <li>Address: Global E-commerce Platform</li>
      </ul>
    </div>
  );
};

export default AboutUs;
