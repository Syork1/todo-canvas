import { useState } from 'react';
import { Squircle } from "@squircle-js/react";



function Login({onClose}){
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(event){
        event.preventDefault();

        

        //login db call

        onClose();
    }

        return (
            <form onSubmit={handleSubmit}
            className="login-form">

                <button 
                type="button" 
                onClick={()=>onClose()}
                className='xButton'>
                    X
                </button>

                <p>Username</p>
                <input 
                type="text"
                minLength={8}
                required
                value={username}
                onChange={(event)=>{setUsername(event.target.value)}}>
                </input>

                <p>Password</p>
                <input
                type="password"
                minLength={8}
                required
                value={password}
                onChange={(event)=>{setPassword(event.target.value)}}>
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



export default Login