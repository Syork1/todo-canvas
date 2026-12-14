import { useState } from 'react';
import { Squircle } from "@squircle-js/react";



function TaskForm({onClose, onAddTask, existingTask}){
    const [name, setName] = useState(existingTask?.name ?? '')
    const [dueDate, setDueDate] = useState(existingTask?.dueDate ?? '')
    const [desc, setDesc] = useState(existingTask?.desc ?? '')


    function handleSubmit(event){
        event.preventDefault();

        onAddTask({
            name: name || 'New Task', 
            dueDate, 
            x:existingTask?.x ?? 0, 
            y:existingTask?.y ?? 100, 
            id: existingTask?.id ?? crypto.randomUUID(), 
            desc 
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