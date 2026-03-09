import { Card } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Alex"; // change or leave empty ""

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "50px",
      }}
    >
      <Card
        style={{
          width: "22rem",
          padding: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <h3 style={{ marginTop: "20px" }}>
        Hello, {firstName ? firstName : "there!"}
      </h3>

      {firstName && (
        <img
          src="https://i.pravatar.cc/150"
          alt="profile"
          style={{ marginTop: "10px", borderRadius: "50%" }}
        />
      )}
    </div>
  );
}

export default App;
