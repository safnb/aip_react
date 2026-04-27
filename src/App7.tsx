// Данные

// import React, { useState } from 'react';
// function App6() {
// 	const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
// 	const result = notes.map((note, index) => {
// 		return <li key={index}>{note}</li>;
// 	});
// 	return <div>
// 		<ul>
// 			{result}
// 		</ul>
// 	</div>;
// }
// export default App6;

// import React, { useState } from 'react';
// function App7() {
// 	const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
// 	const addNote = () => {
// 		const newValue = notes.length + 1;
// 		setNotes([...notes, newValue]);
// 	};
// 	const result = notes.map((note, index) => {
// 		return <li key={index}>{note}</li>;
// 	});
// 	return <div>
// 		<button onClick={addNote}>Добавить элемент</button>
// 		<ul>
// 			{result}
// 		</ul>
// 	</div>;
// }
// export default App7;

// import React, { useState } from 'react';
// function App7() {
// 	const [notes, setNotes] = useState([1, 
// 		2, 3, 4, 5]); 
	
// 	const result = notes.map((note, index) => {
// 		return <li key={index} onClick={() 
// 			=> doSmth(index)}> 
// 			{note}
// 		</li>;
// 	});
	
// 	return <div>
// 		<ul>
// 			{result}
// 		</ul>
// 	</div>;
// }
// export default App7;

