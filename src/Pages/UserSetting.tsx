import { Box, Flex, Text, Slider, Switch, Divider, Modal, Input, Button, Checkbox, Group, NumberInput, Select, SimpleGrid, TextInput, Title, useMantineTheme, Paper, Stack, InputWrapper, Center } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useDisclosure } from '@mantine/hooks';
import { IconMapPin, IconPhone, IconUserFilled } from '@tabler/icons-react';

function UserSetting() {

    const form = useForm({
        initialValues: {
            name: '',
            email: '',
            phone: '',
            mobile: '',
        },
    });

    return (
        <Center bg='Lavender' style={{ height: '100vh' }}>
            {/* //<div style={{ height: '100vh', width:'80vh' }}> */}


            <Paper bg='blue' variant='gradient' shadow='xs' radius='xl' p='xl' style={{ color: 'white' }}>
                <Title>User Settings</Title>
                <Title order={3}>Lorem ipsum dolor sit amet.</Title>

                <Divider my='md' size={2} color='black' />

                <Title order={4}>Personal Info</Title>
                <Group>
                    <TextInput variant='filled' radius='8' placeholder='First Name'></TextInput>
                    <TextInput variant='filled' radius='8' placeholder='Last Name'></TextInput>
                </Group>

                <Group grow>
                    <Select label='Country' radius='8' variant='filled' placeholder='Select Country' data={['India', 'USA', 'Canada', 'Germany',
                        'Australia', 'Brazil', 'China', 'France']}></Select>
                </Group>
                <Divider my='md' size={2} color='black' />

                <Title order={4}>Notifications</Title>
                <Stack>
                    <Group justify='space-between'>
                        <Text>Weekly reports</Text>
                        <Switch labelPosition='left' color='green' />
                    </Group>

                    <Group justify='space-between'>
                        <Text>Pull requests</Text>
                        <Switch labelPosition='left' color='green' />
                    </Group>

                    <Group justify='space-between'>
                        <Text>Deployments triggers</Text>
                        <Switch labelPosition='left' color='green' />
                    </Group>
                </Stack>

                <Divider my='md' size={2} color='black' />

                <Title order={4}>Security</Title>
                <Stack>
                    <Group justify='space-between'>
                        <Text>Run security check upon log in</Text>
                        <Checkbox
                            defaultChecked
                            labelPosition='left' color="green"
                        />
                    </Group>

                    <Group>
                        <Text size="sm">Less</Text>
                        <Slider color="red" defaultValue={50} style={{ flex: 1, margin: '0 10px' }} />
                        <Text size="sm">More</Text>
                    </Group>
                </Stack>
                <Divider my='md' size={2} color='black' />
                <Group>
                    <Button variant='filled' radius={8} color='green'>Save</Button>
                    <Button variant='default' radius={8}>Cancel</Button>
                </Group>
            </Paper>
        </Center>
    )
};

export default UserSetting;