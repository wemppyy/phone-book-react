export const PhoneBook = ({onAdd}) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const phoneData = {
            name: e.target.name.value,
            surname: e.target.surname.value,
            email: e.target.email.value,
            phone: e.target.phone.value,
        }
        console.log(phoneData);
        
        onAdd(phoneData);
        e.target.reset();
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Phone Book</h2>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                marginBottom: '25px'
            }}>
                <label htmlFor="name">Ім'я:</label>
                <input type="text" id="name" name="name" />
                <br />
                <label htmlFor="surname">Прізвище:</label>
                <input type="text" id="surname" name="surname" />
                <br />
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" />
                <br />
                <label htmlFor="phone">Телефон:</label>
                <input type="tel" id="phone" name="phone" />
            </div>
            <div>
                <button type="submit">Додати контакт</button>
            </div>
        </form>
    )
}