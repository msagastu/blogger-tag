import React, {useState} from 'react';
import {useAuth} from '../authWrapper/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login(){

    const {login} = useAuth();
    const navigate = useNavigate();

    const [userData, setUserData] = useState({
        username: '',
        password: '',
    });

    const onSubmit = (e) => {
        e.preventDefault();
        // console.log(userData);
        //validation 
        if (userData.username.trim() && userData.password.trim()){
            login(userData.username);
            navigate('/');
        } else {
            alert("Please, you have to enter both a username and password.");
        }
        
    }
    return(
        <div>
            <h2>Login</h2>
            
            <form className="login-page" onSubmit={onSubmit} > 
            <input 
            className="login-item"
            placeholder='Enter your username'
            value={userData.username} 
            onChange={e => setUserData({...userData, username: e.target.value})} />

            <br />

            <input 
            className="login-item"
            placeholder='Enter your password'
            type="password"
            value={userData.password} 
            onChange={e => setUserData({...userData, password: e.target.value})} />

            <hr />

            <button className="login-button" type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Login;