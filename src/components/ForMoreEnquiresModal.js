import React, { useState } from "react";
import Modal from "react-modal";
import emailjs from "@emailjs/browser";

Modal.setAppElement("#root");

const customStyles = {
  content: {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "0px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "10px",
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    padding: "40px",
    width: "90%",
    maxWidth: "550px",
    textAlign: "center",
    color: "white",
    boxSizing: "border-box",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.75)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
};

const ForMoreEnquires = ({ isOpen, onRequestClose, setIsModalOpen }) => {
  const [email, setEmail] = useState("");
  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.init({
      publicKey: "069qc1LM4XT-YNsr8",
    });

    const serviceId = "service_xf3sc7w";
    const templateId = "template_gulgxzy";

    const templateParams = {
      userEmail: email,
      userMessage: question,
    };

    emailjs.send(serviceId, templateId, templateParams).then(
      (response) => {
        console.log("SUCCESS!", response.status, response.text);
        alert("Your question has been submitted successfully!");
        setEmail("");
        setQuestion("");
        setIsModalOpen(false); // Close modal only after successful submission
      },
      (err) => {
        console.log("FAILED...", err);
        alert("Submission failed. Please try again.");
      }
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="For More Enquiries"
      style={customStyles}
    >
      <h3>Have a question? Ask us!</h3>
      <br />
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <label
          htmlFor="email"
          style={{ alignSelf: "flex-start", fontSize: "14px" }}
        >
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="Enter your email"
          style={{
            width: "100%",
            maxWidth: "400px",
            padding: "10px",
            margin: "5px 0",
            borderRadius: "5px",
            fontSize: "16px",
            color: "black",
          }}
        />

        <label
          htmlFor="question"
          style={{
            alignSelf: "flex-start",
            fontSize: "14px",
            marginTop: "10px",
          }}
        >
          Your Question:
        </label>
        <textarea
          id="question"
          name="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          required
          placeholder="Type your question here..."
          style={{
            width: "100%",
            maxWidth: "400px",
            padding: "10px",
            margin: "5px 0",
            borderRadius: "5px",
            fontSize: "16px",
            color: "black",
            height: "100px",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            width: "100%",
            maxWidth: "400px",
            marginTop: "10px",
          }}
        >
          <button
            type="submit"
            style={{
              backgroundColor: "#1e90ff",
              color: "white",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Submit
          </button>
          <button
            type="button"
            onClick={onRequestClose}
            style={{
              backgroundColor: "#ff6347",
              color: "white",
              padding: "10px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ForMoreEnquires;
