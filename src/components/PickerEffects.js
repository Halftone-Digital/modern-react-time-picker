import React from 'react';

function PickerEffects({ height }) {
   return (
      <>
         <div className="modern-react-time-picker-top-shadow" style={{ height: `${height * 2}px` }} />
         <div
            className="modern-react-time-picker-bottom-shadow"
            style={{ height: `${height * 2}px` }}
         />
      </>
   );
}

export default PickerEffects;
