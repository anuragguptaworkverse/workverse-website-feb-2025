import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import emailjs from "@emailjs/browser";

Modal.setAppElement("#root");

const customStyles = () => {
  const isMobile = window.innerWidth <= 480;

  return {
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
      padding: isMobile ? "20px" : "40px",
      width: isMobile ? "90%" : "550px",
      maxWidth: "550px",
      textAlign: "center",
      color: "white",
      boxSizing: "border-box",
    },
    overlay: {
      backgroundColor: "rgba(0, 0, 0, 0.75)",
    },
  };
};

const ConfirmationModal = ({
  isOpen,
  onRequestClose,
  setIsModalOpen,
  email,
  setEmail,
}) => {
  const [modalStyles, setModalStyles] = useState(customStyles());

  // console.log("Email id:", email);

  useEffect(() => {
    const handleResize = () => {
      setModalStyles(customStyles());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.init({
      publicKey: "069qc1LM4XT-YNsr8",
    });

    const serviceId = "service_xf3sc7w";
    const templateId = "template_q27ippa";
    const templateParams = {
      message: `User email: ${email}`,
      to_name: "Anuj",
      from_name: email,
    };

    emailjs.send(serviceId, templateId, templateParams).then(
      function (response) {
        console.log("SUCCESS!", response.status, response.text);
        alert("Success!");
        setEmail("");
        setIsModalOpen(false);
      },
      function (err) {
        console.log("FAILED...", err);
        setIsModalOpen(false);
      }
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onRequestClose}
      contentLabel="Request Account Deletion"
      style={modalStyles}
    >
      <h3 style={{ fontSize: "1.5rem", marginBottom: "15px" }}>
        Request Account Deletion?
      </h3>
      <form onSubmit={handleSubmit}>
        <label
          htmlFor="email"
          style={{
            display: "block",
            marginBottom: "15px",
            fontSize: "1rem",
          }}
        >
          Are you sure you want to delete your data?
        </label>

        <button
          type="submit"
          style={{
            backgroundColor: "#1e90ff",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "1rem",
            width: "100%",
            maxWidth: "200px",
            margin: "10px",
          }}
        >
          Yes, Delete
        </button>
        <button
          type="button"
          onClick={onRequestClose}
          style={{
            backgroundColor: "#ff6347",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "1rem",
            width: "100%",
            maxWidth: "200px",
            marginTop: "10px",
          }}
        >
          No
        </button>
      </form>
    </Modal>
  );
};

export default ConfirmationModal;
