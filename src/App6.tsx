// Формы

// import React, { useState } from 'react';
// function App6() {
// 	const [value, setValue] = useState(''); 
// 	return <div>
// 		<input value={value} 
// 			onChange={event => setValue(event.target.value)} 
// 			/> 
// 		<p>text: {value}</p>
// 	</div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function App6() {
// 	const [value1, setValue1] = useState(''); 
// 	const [value2, setValue2] = useState(''); 
// 	return <div>
// 		<input 
// 			value={value1} 
// 			onChange={event => setValue1(event.target.value)} 
// 		/> 
// 		<p>Первый текст: {value1}</p>
// 		<input 
// 			value={value2} 
// 			onChange={event => setValue2(event.target.value)} 
// 		/> 
// 		<p>Второй текст: {value2}</p>
// 	</div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function App6() {
// 	const [value, setValue] = useState('');
// 	function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
// 		setValue(event.target.value);
// 	}
// 	return <div>
// 		<input value={value} onChange={handleChange} />
// 		<p>Количество символов: {value.length}</p>
// 	</div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function getBirthYear(age: number): number {
// 	const currentYear = new Date().getFullYear();
// 	return currentYear - age;
// }
// function App6() {
// 	const [value, setValue] = useState<number | string>('');
// 	function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
// 		setValue(event.target.value);
// 	}
// 	return <div>
// 		<input 
// 			value={value} 
// 			onChange={handleChange} 
// 			type="number" 
// 			placeholder="Введите возраст"
// 		/>
// 		<p>Год рождения: {value ? getBirthYear(Number(value)) : ''}</p>
// 	</div>;
// }
// export default App6;


// import React, { useState } from 'react';
// function App6() {
// 	const [value1, setValue1] = useState(0);
// 	const [value2, setValue2] = useState(0);
//     const [value3, setValue3] = useState(0);
//     const [value4, setValue4] = useState(0);
//     const [value5, setValue5] = useState(0);
// 	function handleChange1(event) {
// 		setValue1(+event.target.value);
// 	}
// 	function handleChange2(event) {
// 		setValue2(+event.target.value);
// 	}
//     function handleChange3(event) {
// 	setValue3(+event.target.value);
// 	}
//     function handleChange4(event) {
// 	setValue4(+event.target.value);
// 	}
//     function handleChange5(event) {
// 	setValue5(+event.target.value);
// 	}
// 	return <div>
// 		<input value={value1} onChange={handleChange1} /> <br></br>
// 		<input value={value2} onChange={handleChange2} /> <br></br>
//         <input value={value3} onChange={handleChange3} /> <br></br>
//         <input value={value4} onChange={handleChange4} /> <br></br>
//         <input value={value5} onChange={handleChange5} />
// 		<p>result: {(value1 + value2 + value3 + value4 + value5) / 5}</p>
// 	</div>
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [checked, setChecked] = useState(true);
// 	return <div>
// 		<input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
// 		<p>состояние: {checked ? 'отмечен' : 'не отмечен'}</p>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [checked, setChecked] = useState(true);
// 	const [message, setMessage] = useState('');
// 	const handleButtonClick = () => {
// 		if (checked) {
// 			setMessage('Приветствие пользователю!');
// 		} else {
// 			setMessage('Прощание с пользователем.');
// 		}
// 	};
// 	return <div>
// 		<input 
// 			type="checkbox" 
// 			checked={checked} 
// 			onChange={() => setChecked(!checked)} 
// 		/>
// 		<button onClick={handleButtonClick}>Показать сообщение</button>
// 		<p>{message}</p>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [html, setHtml] = useState(false);
// 	const [css, setCss] = useState(false);
// 	const [js, setJs] = useState(false);
// 	return <div>
// 		<input 
// 			type="checkbox" 
// 			checked={html} 
// 			onChange={() => setHtml(!html)} 
// 		/>
// 		<span>HTML</span>
// 		<br />
// 		<input 
// 			type="checkbox" checked={css} onChange={() => setCss(!css)} 
// 		/>
// 		<span>CSS</span>
// 		<br />
// 		<input 
// 			type="checkbox" checked={js} onChange={() => setJs(!js)} 
// 		/>
// 		<span>JavaScript</span>
// 		<p>HTML: {html ? 'знаю' : 'не знаю'}</p>
// 		<p>CSS: {css ? 'знаю' : 'не знаю'}</p>
// 		<p>JavaScript: {js ? 'знаю' : 'не знаю'}</p>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [checked, setChecked] = useState(true);
// 	let message;
// 	if (checked) {
// 		message = <p>сообщение 1</p>;
// 	} else {
// 		message = <p>сообщение 2</p>;
// 	}
// 	return <div>
// 		<input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
// 		<div>{message}</div>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [checked, setChecked] = useState(false);
// 	let content;
// 	if (checked) {
// 		content = (
// 			<div>
// 				<h2>Ура, вам уже есть 18</h2>
// 				<p>здесь расположен контент только для взрослых</p>
// 			</div>
// 		);
// 	} else {
// 		content = (
// 			<div>
// 				<p>увы, вам еще нет 18 лет:(</p>
// 			</div>
// 		);
// 	}
// 	return <div>
// 			<input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
// 			Мне уже есть 18 лет
// 		<div>{content}</div>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [checked, setChecked] = useState(true);
// 	return <div>
// 		<input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
// 		{checked && <p>Текст, который виден только, когда чекбокс отмечен</p>}
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const texts = ['text1', 'text2', 'text3', 'text4'];
// 	const [value, setValue] = useState('');
	


// 	const options = texts.map((text, index) => {
// 		return <option key={index}>{text}</option>;
// 	});
	


// 	return <div>
// 		<select value={value} onChange={(event) => setValue(event.target.value)}>
// 			{options}
// 		</select>
// 		<p>
// 			ваш выбор: {value}
// 		</p>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const cities = ['Москва', 'Санкт-Петербург', 'Екатеринбург', 'Казань'];
// 	const [value, setValue] = useState(cities[0]);
// 	const options = cities.map((city, index) => {
// 		return <option key={index} value={city}>{city}</option>;
// 	});
// 	return <div>
// 		<select value={value} onChange={(event) => setValue(event.target.value)}>
// 			{options}
// 		</select>
// 		<p>
// 			Ваш выбор: {value}
// 		</p>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [value, setValue] = useState('');
// 	return <div>
// 		<select value={value} onChange={event => setValue(event.target.value)}>
// 			<option value="1">text1</option>
// 			<option value="2">text2</option>
// 			<option value="3">text3</option>
// 		</select>
// 		<p>
// 			{value === '1' && 'вы выбрали первый пункт'}
// 			{value === '2' && 'вы выбрали второй пункт'}
// 			{value === '3' && 'вы выбрали третий пункт'}
// 		</p>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [value, setValue] = useState('');
// 	return <div>
// 		<select value={value} onChange={event => setValue(event.target.value)}>
// 			<option value="" disabled>Выберите возрастную группу</option>
// 			<option value="child">от 0 до 12 лет</option>
// 			<option value="teen">от 13 до 17 лет</option>
// 			<option value="young">от 18 до 25 лет</option>
// 			<option value="adult">старше 25 лет</option>
// 		</select>
// 		<p>
// 			{value === 'child' && 'Вы выбрали возрастную группу: от 0 до 12 лет'}
// 			{value === 'teen' && 'Вы выбрали возрастную группу: от 13 до 17 лет'}
// 			{value === 'young' && 'Вы выбрали возрастную группу: от 18 до 25 лет'}
// 			{value === 'adult' && 'Вы выбрали возрастную группу: старше 25 лет'}
// 		</p>
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const [checked, setChecked] = useState(true);
// 	return <div>
// 		<input type="checkbox" defaultChecked={checked} />
// 	</div>;
// }
// export default App6;



// import React, { useState } from 'react';
// function App6() {
// 	const initDate = {year: 2025, month: 12, day: 31,};
// 	const [obj, setObj] = useState(initDate);
// 	function handleChange(prop, event) {
// 		setObj({ ...obj, [prop]: Number(event.target.value) });
// 	}
// 	function getDayOfWeek(year, month, day) {
// 		const date = new Date(year, month - 1, day); // month - 1, так как в JS месяцы от 0 до 11
// 		const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
// 		return days[date.getDay()];
// 	}
// 	const dayOfWeek = getDayOfWeek(obj.year, obj.month, obj.day);
// 	return <div>
// 		<input 
// 			value={obj.year} 
// 			onChange={event => handleChange('year', event)} 
// 			placeholder="Год"
// 			type="number"
// 		/>
// 		<input 
// 			value={obj.month} 
// 			onChange={event => handleChange('month', event)} 
// 			placeholder="Месяц"
// 			type="number"
// 		/>
// 		<input 
// 			value={obj.day} 
// 			onChange={event => handleChange('day', event)} 
// 			placeholder="День"
// 			type="number"
// 		/>
		
// 		<p>
// 			Дата: {obj.year} год, {obj.month} месяц, {obj.day} день
// 		</p>
// 		<p>
// 			День недели: {dayOfWeek}
// 		</p>
// 	</div>;
// }
// export default App6;
