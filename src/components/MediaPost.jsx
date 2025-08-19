import { useState } from 'react';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../utils/firebase-config';
import { useAuth } from '../hooks/useAuth';
import '../style/components/post.css';

const MediaPost = ({ onPostCreated }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [mediaUrl, setMediaUrl] = useState('');
    const [mediaType, setMediaType] = useState('image'); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            setError('Debes iniciar sesión para publicar');
            return;
        }

        if (!isValidUrl(mediaUrl)) {
            setError('Por favor, introduce una URL válida');
            return;
        }

        setLoading(true);
        setError('');

        try {
            await addDoc(collection(db, 'posts'), {
                title,
                description,
                user_id: user.usuario,
                [mediaType === 'image' ? 'url_image' : 'url_video']: mediaUrl,
                create_at: new Date().toISOString(),
                comments: []
            });

         
            setTitle('');
            setDescription('');
            setMediaUrl('');
            if (onPostCreated) {
                onPostCreated();
            }
            
        } catch (err) {
            setError('Error al crear el post: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const isValidUrl = (url) => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    return (
        <div className="post-container">
            <h3>Crear Post con {mediaType === 'image' ? 'Imagen' : 'Video'}</h3>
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
                <div className="media-type-selector">
                    <label>
                        <input
                            type="radio"
                            value="image"
                            checked={mediaType === 'image'}
                            onChange={(e) => setMediaType(e.target.value)}
                        />
                        Imagen
                    </label>
                    <label>
                        <input
                            type="radio"
                            value="video"
                            checked={mediaType === 'video'}
                            onChange={(e) => setMediaType(e.target.value)}
                        />
                        Video
                    </label>
                </div>
                <input
                    type="url"
                    placeholder={`URL de ${mediaType === 'image' ? 'la imagen' : 'el video'}`}
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    className="post-input"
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

export default MediaPost;
