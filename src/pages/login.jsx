import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomInput from '../components/custom-input';
import { useAuth } from '../hooks/useAuth';
import '../style/loginStyle.css';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleViewWall = () => {
        navigate('/');
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
            const result = await login(username, password);
            if (result.success) {
                navigate('/');
            }
        } catch (err) {
            setError(err.message);
        }
    };

    return(
        <div className='login-container'>
            <div className='login-form'>
                <h1 className='login-title'>Login</h1>
                
                <form className='form' onSubmit={handleLogin}>
                    <CustomInput 
                        placeholder='Put your username here' 
                        name='username' 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <CustomInput 
                        placeholder='Put your password here' 
                        name='password' 
                        ispassword={true}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" className='login-button'>Login</button>
                    <button type="button" onClick={handleViewWall} className='view-wall-button'>
                        Ver Muro Interactivo
                    </button>
                    {error && <p className="error-message">{error}</p>}
                </form>
            </div>
            <p>Don't have an account? <a href='/register' className='register-link'>Register here</a></p>
        </div>
    )
}