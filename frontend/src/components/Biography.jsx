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
            Our hospital was founded with a clear purpose — to provide accessible,
            compassionate, and high-quality healthcare to every individual who walks
            through our doors. Over the years, we have grown into a trusted medical
            institution, known for our dedication to patient well-being and our
            commitment to advanced, reliable treatment.
          </p>
          <p>We combine modern medical practices with a patient-first approach,
            ensuring that care is delivered with empathy, professionalism, and
            transparency. From routine checkups to specialized treatments, our
            hospital strives to create a safe and supportive environment for patients
            and their families.
          </p>
          <p> In 2024, we strengthened our mission by integrating technology-driven
            systems to enhance efficiency, accuracy, and the overall patient
            experience. Our Hospital Management System enables faster registrations,
            smoother appointment scheduling, secure medical records, and improved
            coordination across departments.
          </p>
          <p>
            What sets us apart is our unwavering focus on quality care. Our team of
            skilled doctors, nurses, and staff work together to ensure every patient
            receives personalized attention and timely treatment. We aim to make
            healthcare not just a service, but a comforting and healing journey.
          </p>
          <p>At our hospital, your health is our highest priority.</p>
        </div>
      </div>
    </>
  );
};

export default Biography;
