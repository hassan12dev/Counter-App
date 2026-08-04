//import { useEffect, useState } from "react";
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






// import useFetch from "./hook/useFetch";

// function App() {
//     const {
//         data,
//         loading,
//         error
//     } = useFetch("https://jsonplaceholder.typicode.com/users");

//     if (loading) return <h2>Loading...</h2>;

//     if (error) return <h2>{error}</h2>;

//     return (
//         <div>
//             {data &&
//                 data.map((user) => (
//                     <h3 key={user.id}>{user.name}</h3>
//                 ))}
//         </div>
//     );
// }

// export default App;


import { useState, useEffect } from "react";
import useDebounce from "./hook/useDebounce"
function App() {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (debouncedSearch) {
      console.log("API Call:", debouncedSearch);

      // Example:
      // fetch(`/api/search?q=${debouncedSearch}`)
    }
  }, [debouncedSearch]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default App;












