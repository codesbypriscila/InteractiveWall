import { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../utils/firebase-config';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Modal from '../components/Modal';
import TextPost from '../components/TextPost';
import MediaPost from '../components/MediaPost';
import PostDisplay from '../components/PostDisplay';
import '../style/mainStyle.css';
import '../style/components/header.css';

export default function Main() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [postType, setPostType] = useState('');
    const [posts, setPosts] = useState([]);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/login');
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleCreatePost = () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setIsModalOpen(true);
    };

    const fetchPosts = async () => {
        try {
            const q = query(collection(db, 'posts'), orderBy('create_at', 'desc'));
            const querySnapshot = await getDocs(q);
            const postsData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setPosts(postsData);
        } catch (error) {
            console.error('Error fetching posts:', error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setPostType('');
      
        fetchPosts();
    };

    return (
        <div className="main-container">
            <div className="header">
                <div className="header-left">
                    <h1>Interactive Wall</h1>
                </div>
                <div className="header-right">
                    <button onClick={handleCreatePost} className="create-post-button">
                        Crear Publicación
                    </button>
                    <div className="user-info">
                        {user ? (
                            <>
                                <span className="user-greeting">
                                    ¡Bienvenido de nuevo, {user?.name || user?.usuario}! 
                                </span>
                                <button onClick={handleLogout} className="logout-button">
                                    Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <>
                                <span className="guest-greeting">
                                    ¡Bienvenido a nuestra comunidad!
                                </span>
                                <button onClick={handleLogin} className="login-button">
                                    Iniciar Sesión
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
                {!postType ? (
                    <div className="post-type-selector">
                        <h2>¿Qué tipo de publicación quieres crear?</h2>
                        <div className="post-type-buttons">
                            <button onClick={() => setPostType('text')} className="post-type-button">
                                Post de Texto
                            </button>
                            <button onClick={() => setPostType('media')} className="post-type-button">
                                Post con Imagen/Video
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        {postType === 'text' && <TextPost onPostCreated={handleCloseModal} />}
                        {postType === 'media' && <MediaPost onPostCreated={handleCloseModal} />}
                    </>
                )}
            </Modal>

            <div className="posts-container">
                {posts.length > 0 ? (
                    posts.map(post => (
                        <PostDisplay key={post.id} post={post} />
                    ))
                ) : (
                    <div className="no-posts-message">
                        <h3>¡No hay publicaciones aún!</h3>
                        <p>Sé el primero en compartir algo increíble </p>
                    </div>
                )}
            </div>
        </div>
    );
}
