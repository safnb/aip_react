// import React, { useState } from 'react';
// import User from './User';

// function Users() {
//   function id() {
//     return Math.random().toString(36).substr(2, 9);
//   }

//   const [initUsers] = useState([
//     { id: id(), name: 'user1', surname: 'surn1', age: 30 },
//     { id: id(), name: 'user2', surname: 'surn2', age: 31 },
//     { id: id(), name: 'user3', surname: 'surn3', age: 32 },
//   ]);

//   return (
//     <div>
//       <table border={1}>
//         <thead>
//           <tr>
//             <th>Имя</th>
//             <th>Фамилия</th>
//             <th>Возраст</th>
//           </tr>
//         </thead>
//         <tbody>
//           {initUsers.map((user) => (
//             <User 
//               key={user.id}
//               name={user.name} 
//               surname={user.surname} 
//               age={user.age} 
//             />
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
// export default Users;