import { useEffect, useState } from "react";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);


//  function increment(){
//   setCount(count+1);
//  }

//   function Decrement(){
//     if(count>0){
//   setCount(count-1);
//     }

//  }
//  function incrementByFive(){
//   setCount(count+5);
//  }

//    function DecrementByFive(){
//     if(count>=5){
//  setCount(count-5);
//     }
//     else if(count<5){
//      setCount(0);
//     }

//     }


//   const reset = () => {
//     setCount(0);

//   };

//   return (
//     <div className="app">
//       <div className="card">
//         <h2 className="App-heading">COUNTER APP</h2>
//         <div className="display">
//         <div className="counter-box">
//           <button className="btn" onClick={increment}>+</button>
//           <span className="count">{count}</span>
//           <button className="btn" onClick={Decrement}>-</button>
//         </div>
//         <div className="multi-buttons">
//           <button onClick={incrementByFive}>+5</button>
//           <button onClick={DecrementByFive}>-5</button>
//         </div>
//         </div>
//         <div className="reset-btn-box">
//           <button className="reset-btn" onClick={reset}>Reset</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;


// function App() {
//   const [users, setUsers] = useState([])
//   useEffect(() => {
//     async function fetchData() {
//       const res = await fetch("https://jsonplaceholder.typicode.com/users");
//       const data = await res.json();
//       setUsers(data)
//     }
//     fetchData()
//   }, [])
//   console.log(users);

//   return (
//     <div>
//       {users.map(users => (
//         <div key={users.id}>
//           <p>{users.name}</p>
//           <p>{users.email}</p>
//         </div>
//       ))}
//     </div>
//   )
// }
// export default App;







