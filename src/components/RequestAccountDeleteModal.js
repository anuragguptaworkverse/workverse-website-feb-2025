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

const RequestAccountDeleteModal = ({
  isOpen,
  onRequestClose,
  setIsModalOpen,
  openConfirmationModal,
  email,
  setEmail,
}) => {
  const [modalStyles, setModalStyles] = useState(customStyles());

  useEffect(() => {
    const handleResize = () => {
      setModalStyles(customStyles());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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
      <form>
        <label
          htmlFor="email"
          style={{
            display: "block",
            marginBottom: "15px",
            fontSize: "1rem",
          }}
        >
          To initiate the process of deleting your account, please provide your
          email. The deletion process will take approximately six business days.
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
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "5px",
            fontSize: "1rem",
            color: "black",
            border: "1px solid #ccc",
            boxSizing: "border-box",
          }}
        />
        <button
          onClick={() => {
            openConfirmationModal();
          }}
          type="submit"
          style={{
            backgroundColor: "#1e90ff",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "1rem",
            width: "90%",
            maxWidth: "200px",
            margin: "10px",
          }}
        >
          Submit
        </button>
        <button
          type="button"
          onClick={() => {
            onRequestClose();
            setEmail("");
          }}
          style={{
            backgroundColor: "#ff6347",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "1rem",
            width: "90%",
            maxWidth: "200px",
            marginTop: "10px",
          }}
        >
          Cancel
        </button>
      </form>
    </Modal>
  );
};

export default RequestAccountDeleteModal;
