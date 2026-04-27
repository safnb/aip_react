// import React from 'react';
// import styled from 'styled-components';

// // Контейнер для размещения элементов
// const Container = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   gap: 20px;
//   padding: 20px;
//   background-color: #f0f0f0;
// `;

// // DIVA: желтый фон, ширина 150px, высота 150px, граница 2px
// const DIVA = styled.div`
//   width: 150px;
//   height: 150px;
//   background-color: yellow;
//   border: 2px solid black;
// `;

// DIVB: наследуется от DIVA, зеленый фон, граница 3px
// const DIVB = styled(DIVA)`
//   background-color: green;
//   border: 3px solid black;
// `;

// function Block() {
//   return (
//     <Container>
//       <DIVA />
//       <DIVB />
//       <DIVA />
//     </Container>
//   );
// }

// export default Block;


// import React from 'react';
// import styled from 'styled-components';

// // DIVA: желтый фон, ширина 150px, высота 150px, граница 2px
// const DIVA = styled.div`
//   width: 150px;
//   height: 150px;
//   background-color: yellow;
//   border: 2px solid black;
// `;
// // DIVB: наследуется от DIVA, зеленый фон, граница 3px
// const DIVB = styled(DIVA)`
//   background-color: green;
//   border: 3px solid black;
// `;
// function Block() {
//   return (
//     <div>
//       <DIVA />
//       <DIVB />
//     </div>
//   );
// }
// export default Block;


import React from 'react';
import styled from 'styled-components';

// Контейнер для размещения элементов
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background-color: #f0f0f0;
`;

// DIVA: желтый фон, ширина 150px, высота 150px, граница 2px
const DIVA = styled.div`
  width: 150px;
  height: 150px;
  background-color: yellow;
  border: 2px solid black;
`;

// DIVB: наследуется от DIVA, зеленый фон, граница 3px
const DIVB = styled(DIVA)`
  background-color: green;
  border: 3px solid black;
`;

function Block1() {
  return (
    <Container>
      <DIVA />
      <DIVB />
      <DIVA />
    </Container>
  );
}

export default Block1;