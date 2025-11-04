export const PhoneList = ({ phones, onDelete, onEdit }) => {
    return phones.length === 0 ? (
        <p style={{ opacity: 0.5 }}>Додай новий контакт</p>
    ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
            {phones.map((phone) => (
                <li
                    key={phone.id}
                    style={{
                        marginBottom: "10px",
                        padding: "10px",
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "25px",
                    }}
                >
                    <div>
                        <strong>
                            {phone.name} {phone.surname}
                        </strong>
                        <br />
                        {phone.email} - {phone.phone}
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                        <button onClick={() => onEdit(phone)}>
                            Редагувати
                        </button>
                        <button onClick={() => onDelete(phone.id)}>
                            Видалити
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
};
