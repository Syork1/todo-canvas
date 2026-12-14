import { DragDropProvider } from '@dnd-kit/react';
import { Squircle } from "@squircle-js/react";
import { useState } from 'react';
import { TransformComponent, TransformWrapper } from "react-zoom-pan-pinch";
import './App.css';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import Login from './Login';
import SignUp from './SignUp'
import Logo from './assets/Logo.png';

function App() {
  const [openForm, setOpenForm] = useState('none')
  const [tasks, setTasks] = useState([])
  const [dragDisabled, setDragDisabled] = useState(false)
  const [existingTask, setExistingTask] = useState(null)
  const [username, setUsername] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)

  // add new task to database or update existing task
  async function handleAddTask(updatedTask){  

    if (!loggedIn){
      setTasks((prevTasks) => existingTask ?  prevTasks.map((task) => task.id === existingTask.id ? updatedTask : task)
    : [...prevTasks, updatedTask]);
    return; // if not logged in, just save th task locally
    }


    const isEditing = Boolean(existingTask);
    const taskWithOwner = {...updatedTask, owner:username}
    const response = await fetch(
      isEditing 
      ? `http://localhost:3001/api/tasks/${existingTask.id}`
      : 'http://localhost:3001/api/tasks', 
      {
        method: isEditing ? 'PUT' : 'POST', 
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify(taskWithOwner)
      }
    );

    if (!response.ok) {
      console.error('Could not save task:', await response.text());
      return;
    }


    const savedTask = await response.json();

    setTasks((prevTasks) => existingTask ?  prevTasks.map((task) => task.id === existingTask.id ? savedTask : task)
    : [...prevTasks, savedTask]);

  }

  // move task (and its database coordinates) when finished dragging
  async function handleDragEnd(event, scale) {
    setDragDisabled(false);

    if (event.cancelled) return;
    const { source, position } = event.operation;
    if (!source) return;

    const deltaX = (position.current.x - position.initial.x)/scale;
    const deltaY = (position.current.y - position.initial.y)/scale;

    const movedTask = tasks.find((task=>String(task.id) === String(source.id)))
    if (!movedTask) return;
    const updatedTask = {
        ...movedTask,
        x: movedTask.x + deltaX,
        y: movedTask.y + deltaY
    };

    setTasks((prevTasks) =>
    prevTasks.map((task) =>
        String(task.id) === String(source.id)
            ? updatedTask
            : task
    )
    );

    try{
      const response = await fetch(`http://localhost:3001/api/tasks/${updatedTask.id}`, {
        method: `PUT`,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedTask)
      })
      if (!response.ok){
        console.error('task position could not b e saved: ', await response.text());
      }
    } catch(err){
      console.error('Failed to save task position: ', err)
    }


  }

  // delete task from database
  async function handleDelete(taskId){
    if(loggedIn){
      try{
        const response = await fetch(`http://localhost:3001/api/tasks/${taskId}`, {
          method: `DELETE`});
        if (!response.ok){
          console.error('Task could not be deleted: ');
          return;
        }
    } catch(err){
      console.error("Failed to delete task: ", err);
      return;
      }
    }
    setTasks((prevTasks)=>prevTasks.filter((task)=>String(task.id) !== String(taskId)));
  }

  return (
    <>
      <button
      className="add-task-button"
      aria-label="Create new task"
      onClick={() => {setOpenForm('task')
          setExistingTask(null)
      }}
      >
        +
      </button>

      <header
      className="header"
      > {/*
          <img src={Logo} 
          className="logo" width="60" height="60" alt="Logo"/>
          */}

        {loggedIn && <>

          <header
          className = "hello-header" >
            Hello, {username}
          </header> 

          <Squircle
          className = "logout-button"
          onClick={() => {setUsername('')
                          setLoggedIn(false)
                          setTasks([])
          }}
          cornerRadius={30}
          cornerSmoothing={0.3}>
            Log out
          </Squircle></>}

        {!loggedIn && 
          <>
            <header
            className = "hello-header" >
              Log in to save tasks
            </header> 
            <Squircle
            className = "login-button"
            onClick={() => setOpenForm('login')}
            cornerRadius={30}
            cornerSmoothing={0.3}>
              Log in
            </Squircle>

            <Squircle
            className = "sign-up-button"
            onClick={() => setOpenForm('signup')}
            cornerRadius={30}
            cornerSmoothing={0.9}>
              Sign up
            </Squircle>
          </>
        }
      </header>

      {openForm == 'task' && 
        <TaskForm 
        onClose={()=>{
          setExistingTask(null)
          setOpenForm('none')}}
        onAddTask={(task)=>handleAddTask(task)}
        onDelete={()=>{
          handleDelete(existingTask.id);
          setExistingTask(null);
          setOpenForm('none');
        }}
        existingTask={existingTask}/>}

      {openForm == 'login' && 
        <Login 
        onClose={()=>setOpenForm('none')}
        onLogin={(user)=>{
          setTasks(user.tasks || [])
          setUsername(user.username);
          setLoggedIn(true);
        }}/>}

      {openForm == 'signup' && 
        <SignUp 
        onClose={()=>setOpenForm('none')}
        onSignup={(user)=>{
          setTasks([]);
          setUsername(user.username)
          setLoggedIn(true)
          setOpenForm('none')
        }
        }/>}

      <TransformWrapper
      initialScale={1}
      minScale={.25}
      maxScale={3}
      centerOnInit={false}
      wheel={{
        step: .0005
      }}
      panning={{ disabled: dragDisabled, 
        excluded: ["task-item"]
       }}
      >
        {({state})=>(
        <TransformComponent
        wrapperStyle={{
          width: "100%", 
          height: "calc(100vh - 65px)",
          marginTop: "65px",
          overflow: "hidden"
        }}
        contentStyle={{
          width: "2000px", 
          height: "2000px"
        }}>
          <DragDropProvider   
          onDragStart={()=>setDragDisabled(true)}
          onDragEnd={(event)=>handleDragEnd(event, state.scale)}
          >
            <div className="task-workspace">
              {tasks.map((task) => (
                <TaskItem 
                key={task.id}
                id={task.id}
                name = {task.name}
                dueDate = {task.dueDate}
                x = {task.x}
                y = {task.y}
                desc = {task.desc}
                color = {task.color}
                onClick={() => {
                  setExistingTask(task) 
                  setOpenForm('task')
                }}
                />
              ))}

            </div>  
          </DragDropProvider>
        </TransformComponent>
        )}
      </TransformWrapper>
    </> 
  )
}

export default App
