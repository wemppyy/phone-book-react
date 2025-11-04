export const EditForm = ({ phone, onSave, onCancel }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(
      phone.id,
      e.target.name.value,
      e.target.surname.value,
      e.target.email.value,
      e.target.phone.value
    );
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Редагувати контакт</h2>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        marginBottom: '20px'
      }}>
        <label htmlFor="edit-name">Ім'я:</label>
        <input type="text" id="edit-name" name="name" defaultValue={phone.name} required />
        
        <label htmlFor="edit-surname">Прізвище:</label>
        <input type="text" id="edit-surname" name="surname" defaultValue={phone.surname} required />
        
        <label htmlFor="edit-email">Email:</label>
        <input type="email" id="edit-email" name="email" defaultValue={phone.email} required />
        
        <label htmlFor="edit-phone">Телефон:</label>
        <input type="tel" id="edit-phone" name="phone" defaultValue={phone.phone} required />
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
        <button type="button" onClick={onCancel}>Скасувати</button>
        <button type="submit">Зберегти</button>
      </div>
    </form>
  );
};
