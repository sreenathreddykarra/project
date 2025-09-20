import {useState,useEffect} from 'react';

export function useResizablePanel(draggerId,initialWidth=280,minWidth=180,maxWidthOffset=200) {
  const[detailsWidth,setDetailsWidth]=useState(initialWidth);

  useEffect(()=>{
    const handleDetailsDrag=e=>{
      const newWidth=Math.max(minWidth,Math.min(window.innerWidth-maxWidthOffset,window.innerWidth-e.clientX));
      setDetailsWidth(newWidth);
    };
    const removeListeners=()=>{
      window.removeEventListener('mousemove',handleDetailsDrag);
      window.removeEventListener('mouseup',removeListeners);
    };
    const detailsMousedown=e=>{
      e.preventDefault();
      window.addEventListener('mousemove',handleDetailsDrag);
      window.addEventListener('mouseup',removeListeners);
    };

    const dtDragger=document.getElementById(draggerId);
    if (dtDragger)dtDragger.addEventListener('mousedown',detailsMousedown);

    return()=>{
      if (dtDragger)dtDragger.removeEventListener('mousedown',detailsMousedown);
    };
  },[draggerId,minWidth,maxWidthOffset]);

  return{detailsWidth};
}