import { useState } from 'react';
import { Squircle } from "@squircle-js/react";



function TaskForm({onClose, onAddTask}){
    const [name, setName] = useState('')
    const [dueDate, setDueDate] = useState('')
    const [desc, setDesc] = useState('')

    function handleSubmit(event){
        event.preventDefault();

        if (name == ''){
            onAddTask({name:'New Task', dueDate, x:0, y:100, id:crypto.randomUUID(), desc});
        } else{
            onAddTask({name, dueDate, x:0, y:100, id:crypto.randomUUID(), desc});
        }
        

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

                <input 
                type="text"
                value={desc}
                placeholder="Description"
                onChange={(event)=>{setDesc(event.target.value)}}>
                </input>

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