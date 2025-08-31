
import { useState } from "react";
import { MdDeleteOutline } from "react-icons/md";
import { GrEmoji } from "react-icons/gr";



export const TodoList = ({ data, onHandleDeleteTodo, onHandleMarkDone }) => {

   const [showMsg, setShowMsg] = useState(false);
  return (
    <li className="task-item">
      <span>{data}</span>
      <div style={{ position: "relative", display: "inline-block" }}>
        <button
          onMouseEnter={() => setShowMsg(true)}
          onMouseLeave={() => setShowMsg(false)}
          className="task-btn done-btn"
          onClick={onHandleMarkDone}
        >
          <GrEmoji size={25} />

        </button>
        {showMsg && (
          <div
            style={{
              position: "absolute",
              top: "-30px",
              backgroundColor: "black",
              color: "white",
              padding: "5px 10px",
              borderRadius: "5px",
              fontSize: "12px",
              whiteSpace: "nowrap",
            }}
          >
            You want to add emoji so click it once
          </div>
        )}
        <button
          className="task-btn delete-btn"
          onClick={() => onHandleDeleteTodo(data)}        
        >
          <MdDeleteOutline size={25}/>
         
        </button>
      </div>
    </li>
  );
};
