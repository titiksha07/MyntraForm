import React from 'react';
import { useState } from 'react';

function TabForm() {
  const tabs = Object.keys(formConfig);
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  console.log('formData', formData);

  function renderField(field, active) {
    const { name, label, type, options } = field;
    const value =
      formData?.[active]?.[name] || (type == 'checkbox' ? false : '');

    switch (type) {
      case 'text':
      case 'number':
      case 'email':
        return (
          <div>
            {label}
            <input
              type={type}
              value={value}
              name={name}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  [active]: { ...prev[active], [name]: e.target.value },
                }))
              }
            />
            {errors?.[active]?.[name] && (
              <div style={{ color: 'red' }}>{errors?.[active]?.[name]}</div>
            )}
          </div>
        );
      case 'checkbox':
        return (
          <div>
            <label>{label}</label>
            {options.map((opt) => (
              <div>
                <input
                  type={type}
                  checked={!!formData?.[active]?.[opt]}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      [active]: {
                        ...prev[active],
                        [opt]: e.target.checked,
                      },
                    }))
                  }
                />
                {opt}
              </div>
            ))}
          </div>
        );
      case 'radio':
        return (
          <div>
            <label>{label}</label>
            {options.map((opt) => (
              <div>
                <input
                  type={type}
                  value={opt}
                  name={name}
                  checked={value === opt}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      [activeTab]: {
                        ...prev[activeTab],
                        [name]: opt,
                      },
                    }))
                  }
                />
                {opt}
              </div>
            ))}
          </div>
        );
      case 'select':
        return (
          <div>
            {label}
            <select
              value={value}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  [active]: {
                    ...prev[active],
                    [name]: e.target.value,
                  },
                }))
              }
            >
              {options.map((opt) => (
                <option value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        );
    }
  }

  function validate() {
    let newErrors = { ...errors, [activeTab]: {} };
    let valid = true;
    let fields = formConfig[activeTab];
    fields.forEach(({ name, type, validate, required }) => {
      const value = fields.name;
      if (required) {
        const isEmpty = !value;
        if (isEmpty) {
          (newErrors[activeTab][name] = 'Required field'), (valid = false);
        }
      }
      if (validate && !validate(value)) {
        newErrors[activeTab][name] = 'Invalid patterns in field';
        valid = false;
      }
    });
    setErrors(newErrors);
    return valid;
  }
  return (
    <>
      <div>
        {tabs.map((tab, i) => (
          <button
            style={{
              border: activeTab === tab ? '2px solid blue' : '1px solid black',
            }}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
        <div>
          <div>
            {formConfig[activeTab].map((field) =>
              renderField(field, activeTab)
            )}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <button
            onClick={() => {
              if (validate()) {
                setActiveTab(tabs[tabs.indexOf(activeTab) - 1]);
              }
            }}
            disabled={activeTab === tabs[0]}
          >
            Prev
          </button>
          <button
            onClick={() => {
              if (validate()) {
                setActiveTab(tabs[tabs.indexOf(activeTab) + 1]);
              }
            }}
            disabled={activeTab === tabs[tabs.length - 1]}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}
const formConfig = {
  Profile: [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      required: true,
    },
    {
      name: 'age',
      label: 'Age',
      type: 'number',
      required: true,
      validate: (val) => /^\d+$/.test(val),
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
      validate: (val) => /^\S+@\S+\.\S+$/.test(val),
    },
  ],
  Interest: [
    {
      name: 'hobbies',
      label: 'Hobbies',
      type: 'checkbox',
      required: true,
      options: ['Cricket', 'Coding', 'Music'],
    },
    {
      name: 'subscribe',
      label: 'Subscribe?',
      type: 'radio',
      required: true,
      options: ['Yes', 'No'],
    },
  ],
  Settings: [
    {
      name: 'theme',
      label: 'Theme',
      type: 'select',
      required: true,
      options: ['Dark', 'Light'],
    },
    {
      name: 'notification',
      label: 'Notification',
      type: 'checkbox',
      required: true,
      options: ['Email', 'SMS'],
    },
  ],
};
function App() {
  return (
    <>
      <div>
        Hello Tab Form
        <TabForm />
      </div>
    </>
  );
}

export default App;
