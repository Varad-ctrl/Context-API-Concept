import React, { useContext, useState } from 'react'
import UserContext from '../context/UserContext'
function Login() {

    const [username, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const { setUser } = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({ username, password })
    }
    return (
        <div>
            <h3 className='text-3xl bg-green-300 text-center'>Login Page</h3>
            <input className='text-center' type="text" placeholder='UserName' value={username} onChange={(e) => setUserName(e.target.value)} />
            <br />
            <input className='text-center' type="password" placeholder='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            <br /><br />
            <button className='text-center' onClick={handleSubmit}>Submit</button>
        </div>
    )
}

export default Login