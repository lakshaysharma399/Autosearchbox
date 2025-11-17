import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [data, setData] = useState([]);
  const [input, setInput] = useState("");
  const [storage, setStorage] = useState({});


  useEffect(() => {

   const timer = setTimeout(() => {

      async function func(){
        try{

          if(storage[input]){
            setData(storage[input]);
            return;

          }
  
          const res = await fetch(`https://dummyjson.com/recipes/search?q=${input}`);
          const ans = await res.json();     
          setData(ans.recipes);

          setStorage((prev) => ({...prev, [input] : ans.recipes}));
  
        }catch(error){
          console.log(error);
        }
      }

      func();

    }, 300);

    return () => clearTimeout(timer);

    

  }, [input])



  return (
    <>
    <div className='container'>
      <div className='innercont'>


    <input className='input' type="text" onChange = {(e) => setInput(e.target.value)} value = {input}/>

<div className='innerdiv'>
  {data.map((item, index) => {

   return <div className='suggestions' key={index}>{item.name}</div>

})}
</div>

      </div>


    </div>
   
     
       
    </>
  )
}

export default App
