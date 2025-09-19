import { Modal, Input, Button, Checkbox, Group, NumberInput, Select, SimpleGrid, TextInput, Title, useMantineTheme, Paper, Stack, InputWrapper, Center } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { IconMapPin, IconPhone, IconUserFilled } from '@tabler/icons-react';

function Demo() {
  const form = useForm({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      mobile: '',
    },

    validate: {
      phone: (value) =>
        /^\d+$/.test(value) ? null : 'Phone number must contain only digits',
    },

  });
  const [opened, { open, close }] = useDisclosure(false);


  return (

    // <form>
    <Center bg="black" style={{ height: '100vh' }}>


      <Paper shadow="xs" radius="xl" p="xl">

        <Title order={2} mb="md" ta="center">
          Shipping
        </Title>

        <Stack>
          <Group>

            <IconUserFilled size={20} />
            <TextInput
              variant="filled"
              placeholder="John Doe"
              key={form.key('name')}
              {...form.getInputProps('name')}
            />
          </Group>
          <Group>
            <IconPhone />
            <TextInput
              withAsterisk
              variant='filled'
              placeholder='Phone Number'
              key={form.key('phone')}
              // {...form.validate('phone')}
              {...form.getInputProps('phone')} />

            <InputWrapper>

              <TextInput
                withAsterisk
                variant='filled'
                placeholder='Mobile'
                {...form.getInputProps('mobile')} />
            </InputWrapper>
          </Group>

          <Group>
            <IconMapPin size={20} />
            <TextInput

              variant="filled"
              placeholder="123 Main Street"
              {...form.getInputProps('address')}
            />
          </Group>

          {/* <SimpleGrid cols={3} spacing="md"> */}
          <Group>
            <Select variant='filled' placeholder='City' data={['Jaipur', 'Jodhpur', 'Kota', 'Ajmer']}></Select>
            <Select variant='filled' placeholder='State' data={['Rajasthan', 'Gujarat', 'Maharastra', 'Uttar Pradesh']}></Select>
            <TextInput variant='filled' placeholder='Zip'></TextInput>
          </Group>
          {/* </SimpleGrid> */}

          <Group justify="center">
            <Button color='black' radius={8} >Back To Cart</Button>
            <Button color='green' radius={8} onClick={open}>Proceed</Button>

          </Group>
        </Stack>
      </Paper>
      <Modal opened={opened} onClose={close} title="Authentication">
        
        <TextInput
          label="Address"
          placeholder="Please Enter Address"
        />
        <TextInput
          label="Are your working presently or superannuated"
          placeholder="Please Enter"
        />
      </Modal>
    </Center>
  );

}
export default Demo;