import { Squircle } from "@squircle-js/react";
import {useDraggable} from '@dnd-kit/react';

function TaskItem({id, name, dueDate, x, y, desc, owner, color, onClick}){

    const {ref, isDragging} = useDraggable({
        id
    });
    console.log("Task color:", color);
    return(
        <div 
        ref={ref}
        onClick={() => onClick()}
        data-no-pan
        className = {`task-item ${isDragging ? "is-dragging" : ""}`}
        style={{
                backgroundColor: color,
                position: "absolute",
                left: `${x}px`, 
                top: `${y}px`}}>
            <Squircle
            cornerRadius={20}
            cornerSmoothing={0.9}
            fill={color}
            style={{backgroundColor: color,}}>
                <div className="task-content">
                    <h3>{name}</h3>
                    <p>{dueDate}</p>
                </div>
            </Squircle>
        </div>
    );
}

export default TaskItem