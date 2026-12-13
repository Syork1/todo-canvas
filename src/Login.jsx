import { useState } from 'react';
import { Squircle } from "@squircle-js/react";



function Login({onClose, onLogin}){
    const [identifier, setIdentifier] = useState('')
    const [password, setPassword] = useState('')

    async function handleSubmit(event){
        event.preventDefault();

        try{
            const response = await fetch('http://localhost:3001/api/login',
            {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({ identifier, password})
            });
            
            const result = await response.json();
            if(!response.ok){
                alert(result.error || 'Log in failed')
                return;
            }

            onLogin(result)
            onClose();
        } catch(err){
            console.error('Login request failed ', err)
        }
        

    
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

                <p>Username or Email</p>
                <input 
                type="text"
                minLength={8}
                required
                value={identifier}
                onChange={(event)=>{setIdentifier(event.target.value)}}>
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