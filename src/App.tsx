import React, { useState } from 'react';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/core/styles/AppShell.css';
import '@mantine/core/styles/Stepper.css';
import '@mantine/dropzone/styles.css';
import { useForm } from '@mantine/form';
import {
  TextInput,
  Button,
  Box,
  Container,
  Title,
  Notification,
} from '@mantine/core';
import UserSetting from './Pages/UserSetting';
import FormApp from './Pages/form';
import Demo from './Pages/Demo';
import Table from './Pages/Table';

function App() {
  const form = useForm({
    initialValues: {
      name: '',
      email: '',
    },

    validate: {
      name: (value) =>
        value.trim().length < 2 ? 'Name must be at least 2 characters' : null,
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : 'Invalid email format',
    },
  });

  const [submitted, setSubmitted] = useState(false);


  return (
  <>
   <FormApp/>
  <Demo/>
<UserSetting/>
<Table/>
</>
  );
}

export default App;

