// App.js
import React, { useState } from 'react';
import './index.css';

function App() {
  // Массив пользователей
  const [users] = useState([
    { id: 1, name: 'Анна Петрова', email: 'anna.petrova@email.com', active: true },
    { id: 2, name: 'Дмитрий Иванов', email: 'dmitry.ivanov@email.com', active: false },
    { id: 3, name: 'Елена Сидорова', email: 'elena.sidorova@email.com', active: true },
    { id: 4, name: 'Михаил Козлов', email: 'mikhail.kozlov@email.com', active: true },
    { id: 5, name: 'Ольга Морозова', email: 'olga.morozova@email.com', active: false },
    { id: 6, name: 'Александр Волков', email: 'alexander.volkov@email.com', active: true },
    { id: 7, name: 'Татьяна Лебедева', email: 'tatyana.lebedeva@email.com', active: false },
    { id: 8, name: 'Сергей Новиков', email: 'sergey.novikov@email.com', active: true }
  ]);

  // Состояния для поиска и фильтрации
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);

  // Фильтрация пользователей
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = 
      statusFilter === 'all' || 
      (statusFilter === 'active' && user.active) || 
      (statusFilter === 'inactive' && !user.active);
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Управление пользователями</h1>
        
        {/* Панель поиска и фильтрации */}
        <div className="controls-panel">
          <div className="controls-wrapper">
            {/* Поле поиска */}
            <div className="search-container">
              <input
                type="text"
                placeholder="Поиск по имени..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            {/* Фильтр статуса */}
            <div className="filter-container">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">Все пользователи</option>
                <option value="active">Только активные</option>
                <option value="inactive">Только неактивные</option>
              </select>
            </div>
          </div>
        </div>

        <div className="main-content">
          {/* Список пользователей */}
          <div className="users-section">
            <div className="users-panel">
              <div className="panel-header">
                <h2 className="panel-title">
                  Список пользователей ({filteredUsers.length})
                </h2>
              </div>
              
              {filteredUsers.length > 0 ? (
                <div className="users-list">
                  {filteredUsers.map(user => (
                    <div
                      key={user.id}
                      onClick={() => setSelectedUser(user)}
                      className={`user-item ${selectedUser?.id === user.id ? 'user-item-selected' : ''}`}
                    >
                      <div className="user-info">
                        <div className="user-details">
                          <h3 className="user-name">{user.name}</h3>
                          <p className="user-id">ID: {user.id}</p>
                        </div>
                        <div className="user-status-container">
                          <span className={`user-status ${user.active ? 'status-active' : 'status-inactive'}`}>
                            {user.active ? 'Активен' : 'Неактивен'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p className="empty-title">Пользователи не найдены</p>
                  <p className="empty-subtitle">Попробуйте изменить параметры поиска</p>
                </div>
              )}
            </div>
          </div>

          {/* Блок с информацией о выбранном пользователе */}
          <div className="info-section">
            <div className="info-panel">
              <div className="panel-header">
                <h2 className="panel-title">Информация о пользователе</h2>
              </div>
              
              <div className="info-content">
                {selectedUser ? (
                  <div className="user-details-full">
                    <div className="detail-item">
                      <label className="detail-label">Имя</label>
                      <p className="detail-value">{selectedUser.name}</p>
                    </div>
                    
                    <div className="detail-item">
                      <label className="detail-label">Email</label>
                      <div className="email-container">
                        <p className="email-text">{selectedUser.email}</p>
                      </div>
                    </div>
                    
                    <div className="detail-item">
                      <label className="detail-label">Статус</label>
                      <span className={`detail-status ${selectedUser.active ? 'status-active' : 'status-inactive'}`}>
                        {selectedUser.active ? 'Активен' : 'Неактивен'}
                      </span>
                    </div>
                    
                    <div className="detail-item">
                      <label className="detail-label">ID пользователя</label>
                      <p className="detail-id">#{selectedUser.id}</p>
                    </div>
                  </div>
                ) : (
                  <div className="no-selection">
                    <p className="no-selection-title">Пользователь не выбран</p>
                    <p className="no-selection-subtitle">
                      Кликните на пользователя из списка, чтобы увидеть его email
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;