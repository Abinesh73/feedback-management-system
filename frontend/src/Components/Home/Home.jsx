import React from "react";
import Navbar from "../Navbar/Navbar";
import Form from "../Forms/Form";
import Feedback from "../Feedback/Feedback";
import Contact from "../Contact/Contact";
import FeedbackPage from "../Feedbackpage";
const Home = () => {
  return (
    <>
      <Navbar />  {/* ✅ Add Navbar here */}
       <FeedbackPage />
      
      <section id="contact">
        <Contact/>
      </section>
    </>
  );
};

export default Home;
