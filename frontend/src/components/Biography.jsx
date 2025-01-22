import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          
          <p>
          Welcome to CAREPULSE, your trusted partner in healthcare management. We are a forward-thinking team dedicated to revolutionizing how hospitals operate. With a focus on efficiency, transparency, and care, CAREPULSE integrates cutting-edge technology to simplify complex administrative tasks.

Our mission is to empower healthcare providers by streamlining patient records, appointment scheduling, billing, and more—all in one intuitive platform. At CAREPULSE, we believe in enhancing patient care by minimizing the time spent on paperwork, allowing medical professionals to focus on what truly matters: saving lives.

Driven by innovation and a passion for excellence, CAREPULSE is committed to providing a seamless experience for both patients and staff. Together, we aim to set a new standard in hospital management, ensuring every heartbeat counts.

CAREPULSE: Pulse of Care, Heart of Innovation.
          </p>
          
        </div>
      </div>
    </>
  );
};

export default Biography;
