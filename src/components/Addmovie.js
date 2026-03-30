import React from "react";
import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";

function Addmovie({ movies, setMovies }) {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [newmovie, setNewmovie] = useState({
    name: "",
    posterUrl: "",
    description: "",
    rating: ""
  });
  const handleadd = () => {
    setMovies([...movies, newmovie]);
    handleClose();
  }

  return (
    <div>
      <Button className="btn-list" onClick={handleShow}>
        + Add To My List
      </Button>

      <Modal show={show} onHide={handleClose} size="xl">
        <div style={{display:"flex"}}>
          <div className="modal-left">
            <img
              src="https://resizing.flixster.com/P3ITKQPm33gw4K73O9DYCOfyZ4E=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzQ1Zjg4NDFhLWMxY2EtNDU3NC04OTNmLTQ4MTJiMzc3Y2EwZC5qcGc="
              alt="Movie Poster"
              className="modal-pic"
            />
          </div>
          <div className="modal-right">
            <Modal.Header closeButton>
              <Modal.Title>Add New Movie</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label> Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter movie name" onChange={(e)=>setNewmovie({...newmovie, name:e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label> Image</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter movie image URL"
                    onChange={(e)=>setNewmovie({...newmovie, posterUrl:e.target.value})} 
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label> Description</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter movie description"
                    onChange={(e)=>setNewmovie({...newmovie, description:e.target.value})} />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label> Rating</Form.Label>
                  <Form.Control type="text" placeholder="Enter movie rating" onChange={(e)=>setNewmovie({...newmovie, rating:e.target.value})} />
                </Form.Group>
              </Form>
            </Modal.Body>
            <div className="modal-footer">
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
              <Button variant="primary" onClick={handleadd}>
                Save Changes
              </Button>
            </Modal.Footer>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default Addmovie;
