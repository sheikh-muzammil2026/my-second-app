
import { Suspense } from 'react';
import './App.css'
import Countries from '../Countries';
import Deshs from './deshs';

// const countriesPromises = async() => {
//     const res = await fetch('https://openapi.programming-hero.com/api/all');
//     return res.json();
// }

const countriesPromises = fetch('https://openapi.programming-hero.com/api/all')
.then(res=> res.json());

  // const countriesData = countriesPromises();

  const deshsPoromise = fetch("https://openapi.programming-hero.com/api/all")
  .then(res => res.json());
  // console.log(deshsPoromise);

function App() {
  

  return (
   
    <>
   
    <Suspense fallback={<h1>Countries loading...</h1>}>
      <Deshs deshsPoromise={deshsPoromise}></Deshs>
    </Suspense>

     <Suspense fallback={<p>Naidr loading...</p>}>
    {/* <Countries countriesData={countriesData}></Countries> */}
    <Countries  countriesPromises={countriesPromises}></Countries>
    </Suspense>

    </>
  )
}

export default App
