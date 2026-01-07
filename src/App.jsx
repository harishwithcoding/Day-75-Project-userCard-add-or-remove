import React, { use, useState } from "react";
import Card from "./components/Card";

const App = () => {
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [userDesc, setUserDesc] = useState("");

  const [allUsers, setAllUsers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const oldUsers = [...allUsers];
    oldUsers.push({ userName, userRole, userDesc, imageUrl });

    setAllUsers(oldUsers);

    setUserName("");
    setUserRole("");
    setImageUrl("");
    setUserDesc("");
  };

  const deleteHandler = (idx) => {
    const copyUsers = [...allUsers];
    copyUsers.splice(idx, 1);
    setAllUsers(copyUsers);
  };

  return (
    <div className=" h-screen bg-black text-white w-screen flex flex-col items-center gap-10">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-wrap gap-2 border-2 p-2 w-[320px] h-[350px] rounded justify-center"
      >
        <input
          className=" border-2 rounded  px-2 text-2xl"
          type="text"
          placeholder="Enter name"
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
        <input
          className=" border-2 rounded px-2  text-2xl"
          type="text"
          placeholder="Image url"
          value={imageUrl}
          onChange={(e) => {
            setImageUrl(e.target.value);
          }}
        />
        <input
          className=" border-2 rounded px-2  text-2xl"
          type="text"
          placeholder="Enter Role"
          value={userRole}
          onChange={(e) => {
            setUserRole(e.target.value);
          }}
        />
        <input
          className=" border-2 rounded px-2 text-2xl"
          type="text"
          placeholder="Enter Description"
          value={userDesc}
          onChange={(e) => {
            setUserDesc(e.target.value);
          }}
        />
        <button className="m-auto active:scale-95 cursor-pointer bg-emerald-800 text-white   rounded text-2xl px-5 py-2 border-none ">
          Submit
        </button>
      </form>
      <div className="flex gap-4">
        {allUsers.map(function (elem, idx) {
          return <Card idx={idx} elem={elem} deleteHandler={deleteHandler} />;
        })}
      </div>
    </div>
  );
};

export default App;
