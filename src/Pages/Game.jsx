
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import React, { useState } from 'react';
import { AiFillCrown, AiFillCreditCard } from 'react-icons/ai';

const details = [
  { id: 1, icon: <i className="bi bi-1-circle"></i>, title: "Bige-One", content: "Lorem ipsum dolor sit amet consectetur." },
  { id: 2, icon: <i className="bi bi-2-circle"></i>, title: "Bige-Two", content: "Lorem ipsum dolor sit amet consectetur." },
  { id: 3, icon: <i className="bi bi-3-circle"></i>, title: "Bige-Three", content: "Lorem ipsum dolor sit amet consectetur." },
  { id: 4, icon: <i className="bi bi-4-circle"></i>, title: "Bige-Four", content: "Lorem ipsum dolor sit amet consectetur." },
  { id: 5, icon: <i className="bi bi-5-circle"></i>, title: "Bige-Five", content: "Lorem ipsum dolor sit amet consectetur." },
  { id: 6, icon: <i className="bi bi-6-circle"></i>, title: "Bige-Six", content: "Lorem ipsum dolor sit amet consectetur." },
];

const Game = () => {
  // Existing state for name
  const [myName, setMyName] = useState("Holy Boy");
  // New state for counter
  const [count, setCount] = useState(0);

  // Existing click handlers
  const handleClick = () => {
    alert("GDT GAMER");
  };

  const handleClickAgain = (name) => () => {
    alert("GDT IS BACK " + name);
  };

  const handleClickUs = () => {
    setMyName("Holy Father");
  };

  // New counter handlers
  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div className="p-4">
      <Container fluid>
        <Row>
          {details.map((item) => (
            <Col sm={4} key={item.id}>
              <p className="text-danger">{item.icon}</p>
              <h2>{item.title}</h2>
              <p>{item.content}</p>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Existing icons and buttons */}
      <div className="d-flex align-items-center gap-2 my-3">
        <AiFillCrown />
        <AiFillCreditCard />
      </div>

      <div className="d-flex flex-column gap-2">
        <button
          onClick={handleClick}
          className="btn btn-primary"
        >
          Click me
        </button>
        <button
          onClick={handleClickAgain("gdt")}
          className="btn btn-secondary"
        >
          Click me again
        </button>
        <h1>{myName}</h1>
        <button
          onClick={handleClickUs}
                >
          Change name
        </button>

        <div className="mt-4">
          <h2>Counter: {count}</h2>
          <div className="d-flex gap-2">
            <button
              onClick={increment}
              className="btn btn-primary"
            >
              Increment
            </button>
            <button
              onClick={decrement}
              className="btn btn-danger"
            >
              Decrement
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game;

