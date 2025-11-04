export const Modal = ({ children, isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="modal-overlay" 
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000
            }}
            onClick={onClose}
        >
            <div 
                className="modal-content" 
                style={{
                    backgroundColor: 'black',
                    borderRadius: '8px',
                    padding: '50px',
                    position: 'relative'
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    className="modal-close"
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer'
                    }}
                    onClick={onClose}
                >
                    ×
                </button>
                {children}
            </div>
        </div>
    );
};
