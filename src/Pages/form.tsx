import React, { useState } from "react";
import { useDisclosure, useFavicon } from '@mantine/hooks';
import { useForm } from '@mantine/form'
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css'; //if using mantine date picker features
import 'mantine-react-table/styles.css'; //make sure MRT styles were imported in your app root (once)
import { useMemo } from 'react';
import {
    MantineReactTable,
    useMantineReactTable,
    MRT_Table,
     MRT_GlobalFilterTextInput,
  MRT_ToggleFiltersButton,
    type MRT_ColumnDef,
} from 'mantine-react-table';
import { DateInput } from '@mantine/dates'
import {
    Burger, AppShell, Switch, PasswordInput, Container, Anchor, Divider, Modal, Stepper, TextInput,
    Button, Title, Textarea, Checkbox, Select, Grid, Group, Stack, SimpleGrid, Flex, Table, Box,
    Center, Text, useMantineTheme, Accordion,
    Paper, VisuallyHidden, Image,
    Radio,useMantineColorScheme
} from '@mantine/core';
import { Dropzone, DropzoneProps, IMAGE_MIME_TYPE } from '@mantine/dropzone';

type Student={
  sno:string;
  Degree:string;
  YearofPassing:string;
  university:string;
  grade:string;
};
const data:Student[]=[
  {
    sno:'1',
  Degree:'UG',
  YearofPassing:'2024',
  university:'JNU',
  grade:'A',
  },
  {
    sno:'2',
  Degree:'PG',
  YearofPassing:'2024',
  university:'JNU',
  grade:'A',
  },
  {
     sno:'3',
  Degree:'Phd',
  YearofPassing:'2024',
  university:'JNU',
  grade:'A',
  },
  {
     sno:'4',
  Degree:'D.Sc',
  YearofPassing:'2024',
  university:'JNU',
  grade:'A',
  },
  {
     sno:'5',
  Degree:'Any other',
  YearofPassing:'2024',
  university:'JNU',
  grade:'A',
  },
];


function FormApp() {
    const Form = useForm({
        initialValues: {
            name: '',
            email: '',
        }
    });
    const [checked, setChecked] = useState('yes');
    const [active, setActive] = useState(1);
    const nextStep = () => setActive((current) => (current < 3 ? current + 1 : current));
    const prevStep = () => setActive((current) => (current > 0 ? current - 1 : current))
    const [opened, { open, close, toggle }] = useDisclosure(false);

    const columns=useMemo<MRT_ColumnDef<Student>[]>(()=>[
        {
            accessorKey:"sno",
            header:"Sno",
        },
          {
            accessorKey:"Degree",
            header:"Degree",
        },
          {
            accessorKey:"YearofPassing",
            header:"YearofPassing",
        },
          {
            accessorKey:"university",
            header:"University",
        },
          {
            accessorKey:"grade",
            header:"Division/Grade",
        },
    ],[]);

    const table=useMantineReactTable({
        data,
        columns,
        enableColumnFilters:false,
        mantineTableProps:{
withColumnBorders:true,
withRowBorders:true,
highlightOnHover:true,
withTableBorder:true,
striped:"even",

        }
    })

    const demoProps = {
        bg: 'var(--mantine-color-red-light)',
        h: 50,
        mt: 'md',
    };

    const ss = {
        FontFace: 'serif',
    };

    const theme = useMantineTheme();

    return (
        // <form> 
   <Container>
  
        <Paper shadow="xs"  variant="gradient" radius="xl" p="xl" withBorder >
            <AppShell>

                {/* <AppShell.Main> style={{ backgroundColor: '#fdc68f' }} */}


                <Title ta="center" style={{ color: 'white', fontFamily: 'serif', backgroundColor: '#032d43ff' }} >
                    Rajasthan University of Health Sciences, Jaipur
                </Title>

                <Title ta="center" order={3} style={{ color: 'white', fontFamily: 'serif', backgroundColor: '#032d43ff' }}>
                    Application of appointment as PhD. Examiner
                </Title>
                {/* </AppShell.Main>  */}

            </AppShell>
            {/* <Box style={{width:'130px', alignItems: 'center',   padding: '8px' ,height:'130px', border:'2px solid black', display:'flex', justifyContent:'flex-end'}}>
      Applicant photo 
    </Box> */}
            {/* 
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
  <Box
    style={{
      width: '130px',
      height: '130px'
      border: '2px solid black',
    }}
  >
    Applicant photo
        <Dropzone
      onDrop={(files) => console.log('accepted files', files)}
      onReject={(files) => console.log('rejected files', files)}
      maxSize={5 * 1024 ** 2}
      accept={IMAGE_MIME_TYPE}
 
    ></Dropzone>
  </Box>
</div> */}

            <Title order={2} m={10} ta='center'>
                Personal Information
            </Title>
            <SimpleGrid cols={2}>
                <TextInput
                    label="Name"
                    variant="filled"
                    placeholder="Please enter name"
                    radius={8}
                    mx={8}
                    required
                />

                <TextInput
                    label="Father's Name"
                    variant="filled"
                    placeholder="Please enter father's name"
                    radius={8}
                    mx={8}
                    required
                />

            </SimpleGrid>

            <SimpleGrid cols={2}>

                <DateInput
                    label="Date of Birth"
                    placeholder="Enter Date"
                    variant="filled"
                    radius={8}
                    mx={8}
                    pt={8}
                    clearable defaultValue={new Date()}
                    withAsterisk
                />
                <TextInput
                    label="Contact"
                    variant="filled"
                    radius={8}
                    pt={8}
                    mx={8}
                    placeholder="Please Enter Contact No"
                    withAsterisk
                />


            </SimpleGrid>

            <SimpleGrid cols={2}>

                <TextInput
                    label="Email"
                    variant="filled"
                    radius={8}
                    pt={8}
                    mx={8}
                    placeholder="your@email.com"
                />
                <TextInput
                    label="Address"
                    variant="filled"
                    radius={8}
                    pt={8}
                    mx={8}
                    placeholder="Please Enter Address"
                />
            </SimpleGrid>

            <Title order={2} m={10} ta='center'>
                Work Experince
            </Title>
            <SimpleGrid cols={2}>
                <Select label="Designation"
                    variant="filled"
                    placeholder="Select Designation"
                    radius={8}
                    mx={8}
                    pt={8}
                    data={['Associate Professor', 'Professor', 'Sr Professor', 'Director', 'Principal', 'Scientist']}
                />

                <TextInput
                    label="Are your working presently or superannuated"
                    variant="filled"
                    radius={8}
                    mx={8}
                    pt={8}
                    placeholder="Please Enter"
                />

            </SimpleGrid>

            <SimpleGrid cols={2}>
                <Select label="Work Experience"
                    variant="filled"
                    radius={8}
                    mx={8}
                    pt={8}
                    placeholder="Select Experience" data={['Teaching', 'Research', 'Professional']} />

                <TextInput
                    label="Are you PhD. guide in any organization: If you give name of Institue"
                    variant="filled"
                    radius={8}
                    mx={8}
                    pt={8}
                    placeholder="Enter Institute Name"

                />
            </SimpleGrid>


            <SimpleGrid cols={2} mx={8} pt={8}>
                <TextInput
                    radius={8}
                    variant="filled"
                    label="Award if any"
                    placeholder="Mention if any Award"
                />

                <TextInput
                    radius={8}
                    variant="filled"
                    label="Any other Information"
                    placeholder="Mention if any"
                />
            </SimpleGrid>

            <SimpleGrid cols={2} mx={8} pt={8}>
                <label htmlFor="">Work Experince (Teaching, Research, Professional)
                    <Table border={5} striped highlightOnHover >
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th variant="filled">S.No.</Table.Th>
                                <Table.Th>Designation</Table.Th>
                                <Table.Th>Name of an organization</Table.Th>
                                <Table.Th>Period From – To dated </Table.Th>
                                <Table.Th>Total in months and year </Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            <Table.Tr>
                                <Table.Td>1</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>

                                <Table.Td>2</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>3</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>4</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>5</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                        </Table.Tbody>
                    </Table>
                </label>
                {/* <MantineReactTable table={table}/> */}

 <label htmlFor="">Work Experince (Teaching, Research, Professional)
                    <Table border={5} striped highlightOnHover >
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th variant="filled">S.No.</Table.Th>
                                <Table.Th>Designation</Table.Th>
                                <Table.Th>Name of an organization</Table.Th>
                                <Table.Th>Period From – To dated </Table.Th>
                                <Table.Th>Total in months and year </Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            <Table.Tr>
                                <Table.Td>1</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>

                                <Table.Td>2</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>3</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>4</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>

                            <Table.Tr>
                                <Table.Td>5</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                        </Table.Tbody>
                    </Table>
                </label>
            </SimpleGrid>

            <Title order={2} m={10} ta='center'>
                Educational Information
            </Title>
            <SimpleGrid cols={2}>

                <label>Educational qualification
                    <Table border={5} striped highlightOnHover>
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
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>2</Table.Td>
                                <Table.Td>PG</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>3</Table.Td>
                                <Table.Td>Ph.D</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>4</Table.Td>
                                <Table.Td>D. SC</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>5</Table.Td>
                                <Table.Td>Any other</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                        </Table.Tbody>
                    </Table>
                </label>

                <label htmlFor="">Research Project
                    <Table border={5} striped highlightOnHover>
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
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>2</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>3</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>4</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                            <Table.Tr>
                                <Table.Td>5</Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                                <Table.Td><TextInput variant="filled" /></Table.Td>
                            </Table.Tr>
                        </Table.Tbody>
                    </Table>
                </label>
            </SimpleGrid>


            {/* <Title order={2} m={10} ta='center'>
                Research Details
            </Title> 
<label>Research Contribution</label>
<TextInput></TextInput> */}


            <br />
            <Title order={1} ta="center">UNDERTAKING</Title>
            <Group>
                <Text>I</Text>

                <TextInput></TextInput>
                <Text>
                    hereby declare that:
                </Text>

            </Group>

            <Stack>
                1.	The information provided by me in this application is true and correct to the best of my knowledge. I shall produce documents in support of the information claimed, as and when demanded by the University.
            </Stack>

            <Stack>
                2.	I have not been debarred from any examination by any University or by any Board.
            </Stack>

            <Stack>
                3.	I have not been convicted in any civil or criminal court matter.
            </Stack>
            <Stack>
                4.	If any of the information furnished by me is found to be incorrect or false, the University reserves the right to cancel my appointment as a Ph.D. Examiner without any prior notice.
            </Stack>


            <br />
            <SimpleGrid cols={2} mx={8} pt={8}>
                <Group>
                    <Text>
                        <label htmlFor="">Date</label>{<TextInput />}
                    </Text>

                    <Text>
                        <label htmlFor="">Place</label>{<TextInput />}
                    </Text>
                </Group>
            </SimpleGrid>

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

            {/* 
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

    </Accordion> */}
            <Group justify="center">
                <Button
                    variant="filled"
                //   gradient={{from: 'blue', to: 'green', deg: 90}}
                >
                    Submit
                </Button>
            </Group>

        </Paper>
          
   </Container>
    )

}

type College = {

    sno: string;
    degree: string;
    year: string;
    university: string;
    grade: string;
};

//return <MantineReactTable columns={columns} data={data} />;

export default FormApp;