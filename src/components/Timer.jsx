import { useState, useRef, useEffect } from "react";
import { faPlay, faPause, faArrowsRotate } from '@fortawesome/free-solid-svg-icons'

import Input from "../components/Input.jsx"
import Button from "../components/Button.jsx"

function Timer() {
  const sourceUrl = "https://dl.dropbox.com/scl/fi/3rjzqbqsc9mt61jcqgvht/beep-01.mp3?rlkey=79tpb11k2dpsx878tstt3n43t&st=cuzbapkm&dl=0";
  const tInterval = useRef(null);
  const soundRef = useRef(null);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [breakLength, setBreakLength] = useState(5);
  const [sessionLength, setSessionLength] = useState(25);
  const [isBreak, setIsBrake] = useState(false);

  const playSound = () => {
    if (soundRef.current) {
      soundRef.current.currentTime = 0;
      soundRef.current.play();
    }
  };

  const updateTimer = () => {
    setSeconds((prevSec) => {
      let newSec = prevSec === 0 ? 59 : prevSec - 1;
      if (newSec === 59) {
        setMinutes((prevMin) => {
          let newMin = prevMin - 1;
          if (newMin === 0) {
            //TODO: cambiar estilo de indicador
          } else if (newMin < 0) {
            setSeconds(0);
            setIsBrake((prevVal) => {
              const newVal = !prevVal;
              setMinutes(newVal ? breakLength : sessionLength);
              playSound();
              //Cambia el valor de break
              return newVal;
            });
            //return newSec;
          }
          //Retorna el valor actualizad de minutos
          return newMin;
        });
      }
      //retorna el valor del segundo actulaizado
      return newSec;
    });
  };

  const handlePaused = () => {
    clearInterval(tInterval.current);
    tInterval.current = null;
    setIsRunning(false);
  };

  const handleReset = () => {
    if (isRunning) handlePaused();

    soundRef.current.pause();
    soundRef.current.currentTime = 0;
    setIsBrake(false);

    setBreakLength(5);
    setSessionLength(25);

    if (sessionLength === 25) {
      setMinutes(sessionLength);
      setSeconds(0);
    }
  };

  const handlePlayStop = () => {
    if (!isRunning) {
      tInterval.current = setInterval(updateTimer, 500);
      setIsRunning(true);
    } else {
      handlePaused();
    }
  };

  useEffect(() => {
    if (!isBreak) {
      setMinutes(sessionLength);
      setSeconds(0);
    }
  }, [sessionLength]);

  useEffect(() => {
    if (isBreak) {
      setMinutes(breakLength);
      setSeconds(0);
    }
  }, [breakLength]);

  return (
    <>
      <div className={"inputs-container"}>
        <Input label="Break" time={breakLength} setTime={setBreakLength} />
        <Input
          label="Session"
          time={sessionLength}
          setTime={setSessionLength}
        />
      </div>
      <div className={`timer-container ${minutes === 0 && "red"}`}>
        <p id="timer-label">{isBreak ? "Break" : "Session"}</p>
        <p id="time-left">
          {`${minutes < 10 ? "0" + minutes : minutes}:${
            seconds < 10 ? "0" + seconds : seconds
          }`}
        </p>
      </div>
      <div className={"buttons-container row"}>
        <Button
          id="start_stop"
          onclick={handlePlayStop}
          icon={!isRunning ? faPlay : faPause}
        />
        <Button
          id="reset"
          onclick={handleReset}
          icon={faArrowsRotate}
        />
        <audio id="beep" ref={soundRef} src={sourceUrl} hidden></audio>
      </div>
    </>
  );
}

export default Timer;