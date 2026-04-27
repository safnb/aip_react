// Компоненты

// import React from 'react';
// import Product from './Product';
// function App() {
//   return <div>
//     text
//   </div>;
// }
// export default App;


// import React from 'react';
// import Product from './Product';
// function App() {
// 	return <div>
// 		<Product />
// 	</div>;
// }
// export default App;



// import React from 'react';
// import User from './User';
// function App() {
//   return <div>
//     <User />
//   </div>;
// }
// export default App;


// import React from 'react';
// import User from './User';
// function App() {
//   return (
//     <div>
//       <h2>Список пользователей</h2>
//       <User />
//       <User />
//       <User />
//     </div>
//   );
// }
// export default App;


// import React from 'react';
// import Employee from './Employee';
// function App() {
//   return (
//     <div>
//       <Employee />
//       <Employee />
//       <Employee />
//     </div>
//   );
// }
// export default App;


// import React from 'react';
// import User from './User';
// function App() {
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
//           <User firstName="Иван" lastName="Иванов" age={25} />
//           <User firstName="Мария" lastName="Петрова" age={30} />
//           <User firstName="Алексей" lastName="Сидоров" age={28} />
//         </tbody>
//       </table>
//     </div>
//   );
// }
// export default App;


// import React from 'react';
// import User from './User';
// function App() {
//   function id() {
//     return Math.random().toString(36).substr(2, 9);
//   }
//   const users = [
//     { id: id(), name: 'user1', surn: 'surn1', age: 30 },
//     { id: id(), name: 'user2', surn: 'surn2', age: 31 },
//     { id: id(), name: 'user3', surn: 'surn3', age: 32 },
//   ];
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
//           {users.map((user) => (
//             <User 
//               key={user.id}
//               name={user.name} 
//               surn={user.surn} 
//               age={user.age} 
//             />
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
// export default App;

// import React from 'react';
// import Users from './Users';
// function App() {
//   return (
//     <div>
//       <Users />
//     </div>
//   );
// }
// export default App;