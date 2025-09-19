import '@mantine/core/styles.css';
import '@mantine/dates/styles.css'; //if using mantine date picker features
import 'mantine-react-table/styles.css'; //make sure MRT styles were imported in your app root (once)
import { useMemo,useState,useEffect } from 'react';
import {
  MantineReactTable,
  useMantineReactTable,
  type MRT_ColumnDef,
} from 'mantine-react-table';

import { TextInput,Box, Button, Flex, Menu, Text, Title, Group } from '@mantine/core';
import { IconUserCircle, IconSend } from '@tabler/icons-react';

// type Person = {
//   name: string;
//   age: string;
//   phone: string;

// };

// const data:Person[]=[
//   {
//     name:'Yash',
//     age:'21',
//     phone:'1234567',

//   },
//     {
//     name:'Yash',
//     age:'21',
//     phone:'1234567',
//   },
//     {
//     name:'Yash',
//     age:'21',
//     phone:'1234567',
//   },
//     {
//     name:'Yash',
//     age:'21',
//     phone:'1234567',
//   },
//     {
//     name:'Yash',
//     age:'21',
//     phone:'1234567',
//   },
//     {
//     name:'Sonu',
//     age:'21',
//     phone:'1234567',
//   }
// ];

function Table(){
//   const columns=useMemo<MRT_ColumnDef<Person>[]>(()=>[
//   {
//     //accessorKey:"name",
//     header:"Name",  
//      accessorFn:(row) =>  "name",
//      id: 'name', 
//                  Cell: ({ renderedCellValue, row }) => (
//               <Box
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '16px',
//                 }}
//               >            
//                 <span>{renderedCellValue}</span>
//               </Box>
//             ),

//   },
//    {
//     accessorKey:"age",
//     header:"Age",  
//     },
//     {
//     accessorKey:"phone",
//     header:"Phone No",  
//     enableClickToCopy:true,
//     },
// ],
// [])
// const tablee =useMantineReactTable({
//   columns,
//   data,
//   enableClickToCopy:true, 
//   initialState:{pagination:{pageSize:5,pageIndex:0}},
// });
// return <MantineReactTable table={tablee}/>

// const [counter, setcounter]=useState(0);

// const counts=()=>{
//   setcounter(counter+1);
// }
//1
// const setcounts=()=>{
//   setcounter(counter-1);
// }

//  return (
//     <div>
//       <h1>Count: {counter}</h1> {/* re-renders when count changes */}
//       <button onClick={counts}>+</button>
//       <button onClick={setcounts}>-</button>
//     </div>
//   );
//2
// const [isvisibl, setvisible]=useState('true');
// return (
//   <div>
//     <button onClick={()=>setvisible(!isvisibl)}>
// {isvisibl ? 'Hidew' : 'Show'} Textt
//     </button>
    
//       {isvisibl && <p>This is some text you can toggle!</p>}
//   </div>
// )
//3

//const [name, setname]=useState('');
// return(
//     <Group>   
//       <TextInput placeholder='Enter your name' value={name}
//        onChange={(e)=>setname(e.target.value)}></TextInput>
//       <p>Hello, {name}!</p>
//    </Group>

// )

// const [todo, settodo]=useState<string[]>([]);
// const [input, setinput]=useState('');
// const Addtodo=()=>{
// if(input.trim()!==''){
//   settodo([...todo, input]);
//       setinput('');
// }
// }
//   return (
//     <div>
//       <input
//         value={input}
//         onChange={(e) => setinput(e.target.value)}
//         placeholder="New task"
//       />
//       <button onClick={Addtodo}>Add</button>
//       <ul>
//         {todo.map((task, index) => (
//           <li key={index}>{task}</li>
//         ))}
//       </ul>
//     </div>
//   );
//  const [darkMode, setDarkMode] = useState(false);
//   return (
    
//     <div style={{ backgroundColor: darkMode ? '#333' : '#fff', color: darkMode ? '#fff' : '#000', padding: 20 }}>
//       <p>{darkMode ? 'Dark Mode' : 'Light Mode'}</p>
//       <button onClick={() => setDarkMode(prev => !prev)}>Toggle Theme</button>
//     </div>
//   );git

 const [users, setUsers] = useState([]);

 useEffect(()=>{
  fetch('https://jsonplaceholder.typicode.com/users')
  .then((res)=>res.json())
  .then((data)=>setUsers(data));
 },[]);

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  ); 
}
export default Table;

