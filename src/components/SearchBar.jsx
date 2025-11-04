export const SearchBar = ({ searchTerm, onSearchChange }) => {
    return (
        <div style={{
            marginBottom: '20px',
            padding: '10px',
            borderRadius: '5px'
        }}>
            <label htmlFor="search" style={{ marginRight: '10px' }}>
                Пошук за прізвищем:
            </label>
            <input
                type="text"
                id="search"
                placeholder="Введіть прізвище..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                style={{
                    padding: '8px',
                    width: '300px',
                    borderRadius: '4px',
                    border: '1px solid #ccc'
                }}
            />
        </div>
    );
};
