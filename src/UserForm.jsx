import React, { useState } from "react";

function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    groupCode: "",
    email: ""
  });

  // обробник зміни полів
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <div>
      <h2>Форма користувача</h2>

      <form>
        <input
          type="text"
          name="name"
          placeholder="Ім'я"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="surname"
          placeholder="Прізвище"
          value={formData.surname}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="groupCode"
          placeholder="Код групи"
          value={formData.groupCode}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
      </form>

      <h3>Введені дані:</h3>
      <ul>
        <li>Ім'я: {formData.name}</li>
        <li>Прізвище: {formData.surname}</li>
        <li>Код групи: {formData.groupCode}</li>
        <li>Email: {formData.email}</li>
      </ul>
    </div>
  );
}

export default UserForm;