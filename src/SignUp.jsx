import { useState } from 'react';
import { Squircle } from "@squircle-js/react";



function SignUp({onClose}){
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [errors, setErrors] = useState('')

    async function handleSubmit(event){
        event.preventDefault();

        const response = await fetch('http://localhost:3001/api/signup',
        {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({username, email, password})
            }
        );

        if (response){
            onClose();
        } else{
            
        }
    }

        return (
            <form onSubmit={handleSubmit}
            className="signup-form">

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

                <p>Email</p>
                <input 
                type="text"
                minLength={8}
                required
                value={email}
                onChange={(event)=>{setEmail(event.target.value)}}>
                </input>

                <p>Password</p>
                <input
                type="password"
                minLength={8}
                required
                value={password}
                onChange={(event)=>{setPassword(event.target.value)}}>
                </input>

                <p>Confirm Password</p>
                <input
                type="password"
                minLength={8}
                required
                value={password2}
                onChange={(event)=>{setPassword2(event.target.value)}}>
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



export default SignUp