import { useState } from 'react';
import {addDoc, collection } from 'firebase/firestore';
import { db } from '../utils/firebase-config';
import { useAuth } from '../hooks/useAuth';
import '../style/components/post.css';

const TextPost = ({ onPostCreated }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            setError('Debes iniciar sesión para publicar');
            return;
        }

        setLoading(true);
        setError('');

        try {
            await addDoc(collection(db, 'posts'), {
                title,
                description,
                user_id: user.usuario,
                create_at: new Date().toISOString(),
                comments: []
            });

           
            setTitle('');
            setDescription('');
            if (onPostCreated) {
                onPostCreated();
            }
            
        } catch (err) {
            setError('Error al crear el post: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="post-container">
            <h3>Crear Post de Texto</h3>
            <form onSubmit={handleSubmit} className="post-form">
                <input
                    type="text"
                    placeholder="Título"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="post-input"
                    required
                />
                <textarea
                    placeholder="¿Qué quieres compartir?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="post-textarea"
                    required
                />
                <button 
                    type="submit" 
                    className="post-button"
                    disabled={loading}
                >
                    {loading ? 'Publicando...' : 'Publicar'}
                </button>
                {error && <p className="error-message">{error}</p>}
            </form>
        </div>
    );
};

export default TextPost;
