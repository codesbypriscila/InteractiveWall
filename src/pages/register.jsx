import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomInput from "../components/custom-input";
import { useAuth } from '../hooks/useAuth';
import '../style/registerStyle.css';

export default function Register() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        lastname: ''
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleViewWall = () => {
        navigate('/');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        try {
           
            const result = await register(
                formData.username, 
                formData.password,
                formData.name,
                formData.lastname
            );
            
            if (result.success) {
         
                navigate('/login');
            }
        } catch (err) {
            setError(err.message);
        }
    };

    return(
        <div className='register-container'>
            <div className='register-form'>
                <h1 className='register-title'>Register</h1>
                
                <form className='form' onSubmit={handleSubmit}>
                    <CustomInput 
                        placeholder='Put your username here' 
                        name='username'
                        value={formData.username}
                        onChange={handleChange}
                    />
                    <CustomInput 
                        placeholder='Put your password here' 
                        name='password' 
                        ispassword={true}
                        value={formData.password}
                        onChange={handleChange}
                    />
                    <CustomInput 
                        placeholder='Put your name here' 
                        name='name'
                        value={formData.name}
                        onChange={handleChange}
                    />
                    <CustomInput 
                        placeholder='Put your lastname here' 
                        name='lastname'
                        value={formData.lastname}
                        onChange={handleChange}
                    />
                    <button type="submit" className='register-button'>Sign Up</button>
                    <button type="button" onClick={handleViewWall} className='view-wall-button'>
                        Ver Muro Interactivo
                    </button>
                    {error && <p className="error-message">{error}</p>}
                </form>
            </div>
            <p>Have an account? <a href='/login' className='login-link'>Sign In here</a></p>
        </div>
    )
}