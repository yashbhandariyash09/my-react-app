import React, { useState } from "react";
import { useDisclosure,useFavicon } from '@mantine/hooks';
import { useForm } from '@mantine/form'

import { DateInput } from '@mantine/dates'
import {Burger,AppShell,Switch,PasswordInput,Container,Anchor,Divider,Modal, Stepper, TextInput, 
    Button, Title, Textarea, Checkbox, Select, Grid, Group, Stack, SimpleGrid, Flex, Table, 
    Center, Text ,useMantineTheme,Accordion} from '@mantine/core';

function FormApp() {
    const Form = useForm({
        initialValues: {
            name: '',
            email: '',
        }
    });
    const [active, setActive] = useState(1);
     const nextStep = () => setActive((current) => (current < 3 ? current + 1 : current));
     const prevStep = () => setActive((current) => (current > 0 ? current - 1 : current))
     const [opened, { open, close, toggle }] = useDisclosure(false);

  const demoProps = {
    bg: 'var(--mantine-color-red-light)',
    h: 50,
    mt: 'md',
  };
const theme = useMantineTheme();
 
    return (
       
        <form>
            <Title ta="center">
                Rajasthan University of Health Sciences, Jaipur
            </Title>

            <Title ta="center" order={3}>Application of appointment as Ph. D. Examiner</Title>
            <SimpleGrid cols={3}>
                <TextInput
                    label="Name"
                    placeholder="Please enter name"
                />

                <Select label="Designation"
                    placeholder="Select Designation"
                    data={['Associate Professor', 'Professor', ', Sr Professor', 'Director', 'Principal', 'Scientist']}
                />
                <DateInput
                    label="Date of Birth"
                    placeholder="Enter Date"
                    clearable defaultValue={new Date()}
                />
                <TextInput
                    label="Email"
                    placeholder="your@email.com"
                />
                <TextInput
                    label="Contact"
                    placeholder="Please Enter Contact No"
                />
                <TextInput
                    label="Address"
                    placeholder="Please Enter Address"
                />
                <TextInput
                    label="Are your working presently or superannuated"
                    placeholder="Please Enter"
                />

                <Select label="Work Experience"
                    placeholder="Select Experience" data={['Teaching', 'Research', 'Professional']} />

                <TextInput
                    label="Are you Ph. D. guide in any organization: If you give name of Institue"
                    placeholder="Enter Institute Name"
                />
                <label htmlFor="">Work experience (Teaching, Research, Professional)
                    <Table border={5}>
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>S.No.</Table.Th>
                                <Table.Th>Designation</Table.Th>
                                <Table.Th>Name of an organization</Table.Th>
                                <Table.Th>Period From – To dated </Table.Th>
                                <Table.Th>Total in months and year </Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            <Table.Tr>
                                <Table.Td>1</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>2</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>3</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>4</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>5</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                        </Table.Tbody>
                    </Table>
                </label>

                <label>Educational qualification
                    <Table border={5}>
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>S.No</Table.Th>
                                <Table.Th>Degree</Table.Th>
                                <Table.Th>Year of passing</Table.Th>
                                <Table.Th>University/Institute</Table.Th>
                                <Table.Th>Division/ Grade</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            <Table.Tr>
                                <Table.Td>1</Table.Td>
                                <Table.Td>UG</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>2</Table.Td>
                                <Table.Td>PG</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>3</Table.Td>
                                <Table.Td>Ph.D</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>4</Table.Td>
                                <Table.Td>D. SC</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>5</Table.Td>
                                <Table.Td>Any other</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                        </Table.Tbody>
                    </Table>
                </label>

                <label htmlFor="">Research Project
                    <Table border={5}>
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>S.No</Table.Th>
                                <Table.Th>Title of Project</Table.Th>
                                <Table.Th>Funding agency</Table.Th>
                                <Table.Th>Funds received</Table.Th>
                                <Table.Th>On going/ Completed</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            <Table.Tr>
                                <Table.Td>1</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>2</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>3</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>4</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>5</Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                                <Table.Td></Table.Td>
                            </Table.Tr>
                        </Table.Tbody>
                    </Table>
                </label>

                <TextInput
                    label="Award if any"
                    placeholder="Mention if any Award"
                />

                <TextInput
                    label="Any other Information"
                    placeholder="Mention if any"
                />
            </SimpleGrid>
            <br />
            <Title order={1} ta="center">UNDERTAKING</Title>

            <Text>I, _____________________________, hereby declare that:
                1.	The information provided by me in this application is true and correct to the best of my knowledge. I shall produce documents in support of the information claimed, as and when demanded by the University.
                2.	I have not been debarred from any examination by any University or by any Board.
                3.	I have not been convicted in any civil or criminal court matter.
                4.	If any of the information furnished by me is found to be incorrect or false, the University reserves the right to cancel my appointment as a Ph.D. Examiner without any prior notice.
                <br />
                Date: ___________<br />
                Place: ___________
            </Text>
            <Text ta="right">Signature of the Applicant:</Text>
            <br />
            <Text ta="right">Name of the Applicant: </Text>

{/* 
 <Modal opened={opened} onClose={close} title="Authentication">
        <Stepper active={active} onStepClick={setActive}>
                <Stepper.Step label="First step" description="Create an account">
                    Step 1 content: Create an account
                </Stepper.Step>
                <Stepper.Step label="Second step" description="Verify email">
                    Step 2 content: Verify email
                </Stepper.Step>
                <Stepper.Step label="Final step" description="Get full access">
                    Step 3 content: Get full access
                </Stepper.Step>
                <Stepper.Completed>
                    Completed, click back button to get to previous step
                </Stepper.Completed>
            </Stepper>
            
             <Group justify="center" mt="xl">
           <Button variant="default" onClick={prevStep}>Back</Button>
        <Button onClick={nextStep}>Next step</Button>
      </Group>
      </Modal>

      <Button variant="default" onClick={open}>
        Open modal
      </Button>
           <Text>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam, officiis! Fugit minus ea,
        perferendis eum consectetur quae vitae. Aliquid, quam reprehenderit? Maiores sed pariatur
        aliquid commodi atque sunt officiis natus?
      </Text>

      <Divider my="md" variant="dashed" size="sm" label="hello"/>

      <Text>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam, officiis! Fugit minus ea,
        perferendis eum consectetur quae vitae. Aliquid, quam reprehenderit? Maiores sed pariatur
        aliquid commodi atque sunt officiis natus?
      </Text>

      <Divider my="xs" label={<Anchor href="https://mantine.dev" target="_blank" inherit>link label</Anchor>}/>

      <Text>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aperiam, officiis! Fugit minus ea,
        perferendis eum consectetur quae vitae. Aliquid, quam reprehenderit? Maiores sed pariatur
        aliquid commodi atque sunt officiis natus?
      </Text>
    <Container {...demoProps}>Default Container</Container>

      <Container size="xs" {...demoProps}>
        xs Container
      </Container>

      <Container px
      ={0} size={500} {...demoProps}>
        480px Container without padding
      </Container>
      
  <Container fluid h={50} bg="var(--mantine-color-orange-light)">
      Fluid container has 100% max-width
    </Container>
    <Switch size="lg" onLabel="ON" offLabel="OFF" />
       <PasswordInput
      label="Enter Password" withAsterisk
      description="Password"
      placeholder="Password"
      h={50} w={500} size="sm" radius="md"
    /> */}
     

<Accordion defaultValue="item-1" variant="separated" transitionDuration={1000}>
      <Accordion.Item value="item-1">
        <Accordion.Control>First Item</Accordion.Control>
        <Accordion.Panel>
          This is the panel for the first item.
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item value="item-2">
        <Accordion.Control>Second Item</Accordion.Control>
        <Accordion.Panel>
          This is the panel for the second item.
        </Accordion.Panel>
      </Accordion.Item>

      <Accordion.Item value="item-3" >
        <Accordion.Control>Third Item</Accordion.Control>
        <Accordion.Panel>
          This is the panel for the third item.
        </Accordion.Panel>
      </Accordion.Item>

    </Accordion>
 <Button
fullWidth
      variant="gradient"
      gradient={{from: 'blue', to: 'green', deg: 90}}

    >
      Gradient button
    </Button>
        </form>
  
    )

}
export default FormApp;