

import { useState, useRef, useCallback } from "react";
import Confetti from 'react-confetti'
import diceGif from './assets/Good Luck GIF.gif'


function useSoundEffects() {
  const ctxRef = useRef(null);

  function getCtx() {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctxRef.current.state === "suspended") ctxRef.current.resume();
    return ctxRef.current;
  }

  const play = useCallback((type) => {
    const ctx = getCtx();
    const t = ctx.currentTime;

    if (type === "correct") {
      [[523, 0], [659, 0.1], [784, 0.2], [1046, 0.3]].forEach(([freq, delay]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = "triangle";
        osc.frequency.value = freq;
        const st = t + delay;
        gain.gain.setValueAtTime(0, st);
        gain.gain.linearRampToValueAtTime(0.22, st + 0.04);
        gain.gain.linearRampToValueAtTime(0, st + 0.22);
        osc.start(st); osc.stop(st + 0.25);
      });
    }

    if (type === "too-high") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = "square";
      osc.frequency.setValueAtTime(200, t);
      osc.frequency.linearRampToValueAtTime(80, t + 0.4);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.45);
      osc.start(t); osc.stop(t + 0.45);
    }
    if (type === "too-low") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(250, t);
      osc.frequency.linearRampToValueAtTime(420, t + 0.25);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.3);
      osc.start(t); osc.stop(t + 0.3);
    }

    if (type === "start") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(400, t);
      osc.frequency.linearRampToValueAtTime(600, t + 0.15);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.2);
      osc.start(t); osc.stop(t + 0.2);
    }
  }, []);

  return play;
}

export default function Lucky(){

  const[started, setStarted]=useState(false)
  const[randomNum]=useState(Math.floor(Math.random(10-1)*10)+1)
  const[userValue, setUserValue]=useState('')
  const[message, setMessage]=useState('')
  const[won, setWon]=useState(false)
  const play = useSoundEffects()



  function handleClick(){
    play("start")
    setStarted(true)
  }

  function HandleGuess(){
    if(Number(userValue)===randomNum){

      
      play("correct")
      setWon(true) 
      setMessage("Nailed it, Lucky Guess!")
     
    }else if(Number(userValue) > randomNum){
      play("too-high")
      setMessage("Too high, Play Again")

    }else{

    play("too-low")
    setMessage("Too low, Play Again")
   
   
  }


}

  if(!started){
    return(
      
      <div className="start_page">
        <div className="nav_bar"></div>
        <div className="page_compartment">
          <div className="description">
           
            <h1>Lucky Guess</h1>
            <p>A number is hiding between 1–10. Can you find it?</p>

            <div className="img_div">
              <img src={diceGif} alt="start_gif"/>
            </div>
            
            
           
            
          </div>
          
          <div className="Button_holder">
            
            
            <button onClick={handleClick}>Start!</button>
          </div>
        </div>
    </div>
    );
  }

  
  if(won){
  
    return(
      
      <div className="results_page">
        <div className="correct_results_page">
          <Confetti />
        <div className="message">
        <p className="correct_tag">YOU GOT IT</p>
      
        <h2>{message}</h2>
        <p className="para">Your intuition was spot on — you found the hidden number on this round!</p>
        <p className="random">The number is {randomNum}</p>
        </div>
        <div className="results_buttons">
        
        <button onClick={() => {setMessage(""); setWon(false)}}> Start Over </button>
        <button onClick={()=>{setMessage("");setWon(false); setStarted(false)}}>Exit Game </button>
        </div>
    
        </div>
        <div className="nav_bar"></div>
      </div>
    );

}

  if (!won) {

    return(
      <div className="input_page">
        <div className="input_container">
    
          <h2>What's Your <br /><span>Lucky Number</span></h2>
          <p>A number is hiding between 1-10, trust your gut and take a shot.</p>

           
          <input type="number" value={userValue} onChange={(e)=> setUserValue(e.target.value)} required ={true}/>
          <div className="number_guess">
            <p>Pick a number</p>  
            <p>1-10</p>  
          </div>  
          <button type="submit" onClick={HandleGuess}>Take a Guess</button>
          <p className="hint">{message}</p>
       </div>
      </div> 
    );
        
  }



}

  

  

  
 

 




  




