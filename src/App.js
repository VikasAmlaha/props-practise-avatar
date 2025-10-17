import React from "react";
import ReactDOM from "react-dom";

function Avatar({ person, size, imgAddress }) {
  return (
    <img
      className="avatar"
      src={imgAddress}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

export default function Profile() {
  return (
    <>
    <Avatar
        person={{ 
          name: 'A.P.J. Abdul Kalam' 
        }}
        size={100}
        imgAddress={"https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/A._P._J._Abdul_Kalam.jpg/1014px-A._P._J._Abdul_Kalam.jpg"}
    />
    <Avatar
        size={80}
        person={{
          name: 'Aklilu Lemma'
        }}
        imgAddress={"https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Portrait-aklilu-lemma-11.jpg/500px-Portrait-aklilu-lemma-11.jpg"}
      />
      <Avatar
        size={50}
        person={{ 
          name: 'Lin Lanying'
        }}
        imgAddress={"https://upload.wikimedia.org/wikipedia/en/c/cd/Lin_Lanying.jpeg"}
      />
    </>
  );
}
