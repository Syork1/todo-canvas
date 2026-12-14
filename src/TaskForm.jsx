import { useState } from 'react';
import { Squircle } from "@squircle-js/react";

const colors = ["#E3C09C", "#eed583", "#6acd81", "#50deae", "#698de7",  "#b684dc",  "#c746c2"];

function TaskForm({onClose, onAddTask, onDelete, existingTask}){
    const [name, setName] = useState(existingTask?.name ?? '')
    const [dueDate, setDueDate] = useState(existingTask?.dueDate ?? '')
    const [desc, setDesc] = useState(existingTask?.desc ?? '')
    const [color, setColor] = useState(existingTask?.color ?? colors[0])


    function handleSubmit(event){
        event.preventDefault();

        onAddTask({
            name: name || 'New Task', 
            dueDate, 
            x:existingTask?.x ?? 0, 
            y:existingTask?.y ?? 100, 
            id: existingTask?.id ?? crypto.randomUUID(), 
            desc,
            color
            });
        

        onClose();
    }

        return (
            <form onSubmit={handleSubmit}
            className="task-form">

                <button 
                type="button" 
                onClick={()=>onClose()}
                className='xButton'>
                    X
                </button>

                {existingTask && 
                    <button 
                    type="button" 
                    onClick={()=>onDelete()}
                    className='🗑Button'>
                        🗑
                    </button>
                }
                

                <input 
                type="text"
                value={name}
                placeholder="Task name"
                onChange={(event)=>{setName(event.target.value)}}>
                </input>

                <textarea
                rows={4}
                type="text"
                value={desc}
                placeholder="Description"
                onChange={(event)=>{setDesc(event.target.value)}}>
                </textarea>

                <input
                type="date"
                value={dueDate}
                onChange={(event)=>{setDueDate(event.target.value)}}>
                </input>

                <div className='color-options'>
                    {colors.map((swatchColor) => (
                    <button
                        key = {swatchColor}
                        type = 'button'
                        className={`task-color ${color === swatchColor ? "selected" : ""}`}
                        style ={{backgroundColor: swatchColor}}
                        onClick={()=>setColor(swatchColor)}
                        aria-label={`Choose ${swatchColor}`}
                        aria-pressed={color === swatchColor}
                    />
                ))}
                </div>
                
                

                <Squircle
                asChild
                cornerRadius={20}
                cornerSmoothing={0.9}>
                    <button
                    type="submit"
                    className = "confirm-button">
                        Confirm
                    </button>
                </Squircle>
            </form>
        );
}



export default TaskForm