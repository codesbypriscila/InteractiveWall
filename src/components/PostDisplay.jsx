import '../style/components/postDisplay.css';

const PostDisplay = ({ post }) => {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="post-display">
            <div className="post-header">
                <h3 className="post-title">{post.title}</h3>
                <div className="post-meta">
                    <span className="post-author">Por: {post.user_id}</span>
                    <span className="post-date">{formatDate(post.create_at)}</span>
                </div>
            </div>
            
            <div className="post-body">
                {post.description && (
                    <p className="post-description">{post.description}</p>
                )}
                
                {post.url_image && (
                    <img 
                        src={post.url_image} 
                        alt={post.title} 
                        className="post-image"
                    />
                )}
                
                {post.url_video && (
                    <video 
                        src={post.url_video}
                        controls
                        className="post-video"
                    />
                )}
            </div>
        </div>
    );
};

export default PostDisplay;
