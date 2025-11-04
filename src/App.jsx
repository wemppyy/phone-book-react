import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { PhoneBook } from './components/phoneForm'
import { Modal } from './components/modal'
import { PhoneList } from './components/phoneList'
import { EditForm } from './components/EditForm'
import { SearchBar } from './components/SearchBar'

function App() {
  const [phones, setPhones] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPhone, setEditingPhone] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddPhone = (phoneData) => {
    setPhones([...phones, { ...phoneData, id: Date.now() }]);
  };

  const removeItem = (id) => {
    setPhones(phones.filter(phone => phone.id !== id));
  }

  const openEditModal = (phone) => {
    setEditingPhone(phone);
    setIsEditModalOpen(true);
  }

  const handleEdit = (id, newName, newSurname, newEmail, newPhone) => {
    setPhones(phones.map(phone => 
      phone.id === id ? 
      { ...phone, name: newName, surname: newSurname, email: newEmail, phone: newPhone } 
      : phone
    ));
    setIsEditModalOpen(false);
    setEditingPhone(null);
  }

  const filteredPhones = phones.filter(phone => {
    const searchLower = searchTerm.toLowerCase();
    return phone.surname.toLowerCase().includes(searchLower);
  });

  return (
    <div style={{
      display: 'flex',
      gap: '40px',
      alignItems: 'flex-start',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      <div style={{ flex: '0 0 400px' }}>
        <PhoneBook onAdd={handleAddPhone} />
      </div>
      
      <div style={{ flex: '1' }}>
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <PhoneList phones={filteredPhones} onDelete={removeItem} onEdit={openEditModal} />
      </div>
      
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)}>
        {editingPhone && (
          <EditForm 
            phone={editingPhone} 
            onSave={handleEdit}
            onCancel={() => setIsEditModalOpen(false)}
          />
        )}
      </Modal>
    </div>
  )
}

export default App
