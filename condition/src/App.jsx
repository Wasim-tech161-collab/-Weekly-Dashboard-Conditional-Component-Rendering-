// import React from "react";
// // 1. Import all your day components from the component folder
// import Sunday from "./component/Sunday";
// import Monday from "./component/Monday";
// import Tuesday from "./component/Tuesday";
// import Wednesday from "./component/Wednesday";
// import Thursday from "./component/Thursday"; // Matches your file spelling
// import Friday from "./component/Friday";
// import Saturday from "./component/Saturday";

// function App() {
//   // 2. Get today's day index (0 = Sunday, 1 = Monday, etc.)
  
//  const input = prompt("Enter a day number (0 for Sunday, 1 for Monday, etc.):");
//   const dayIndex = parseInt(input, 10);

//   let currentDayComponent;

//   // 3. Match the index to the correct component
//   if (dayIndex === 0) {
//     currentDayComponent = <Sunday />;
//   } else if (dayIndex === 1) {
//     currentDayComponent = <Monday />;
//   } else if (dayIndex === 2) {
//     currentDayComponent = <Tuesday />;
//   } else if (dayIndex === 3) {
//     currentDayComponent = <Wednesday />;
//   } else if (dayIndex === 4) {
//     currentDayComponent = <Thursday />;
//   } else if (dayIndex === 5) {
//     currentDayComponent = <Friday />;
//   } else if (dayIndex === 6) {
//     currentDayComponent = <Saturday />;
//   }

//   return (
//     <div>
//       <h2>Weekly Dashboard</h2>
//       <hr />
//       {/* 4. Render the component here */}
//       {currentDayComponent}
//     </div>
//   );
// }

// export default App;


import React from 'react';
import Marksheet from './component/Marksheet'; // Imports your new marksheet component

function App() {
  return (
    <div>
      <Marksheet />
    </div>
  );
}

export default App;
