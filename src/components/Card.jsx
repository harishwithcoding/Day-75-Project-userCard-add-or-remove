import React from "react";

const Card = (props) => {
  return (
    <div className="border-2 w-[20vw] bg-gray-800 py-4 overflow-hidden rounded-lg flex flex-col items-center px-10">
      <img
        className=" w-[130px] h-[130px] rounded-full mt-4 object-cover border-2"
        src={props.elem.imageUrl}
        alt=""
      />
      <h1 className="text-4xl mt-3 font-semibold ">{props.elem.userName}</h1>
      <h3 className="text-2xl mt-3 font-semibold text-blue-400">
        {props.elem.userRole}
      </h3>
      <p className="text-center text-gray-500 mt-3 text-xl leading-6">
        {props.elem.userDesc}
      </p>
      <button
        onClick={() => {
          props.deleteHandler(props.idx);
        }}
        className="bg-red-600 active:scale-95 cursor-pointer text-white px-5 py-2 font-normal mt-4 rounded"
      >
        Remove
      </button>
    </div>
  );
};

export default Card;
