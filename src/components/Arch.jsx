import React from 'react';
import { archVars } from '../lib/palette';

/**
 * The painted jharokha arch frame. `k` picks the colour set.
 * Put content in children, or pass `photo` to fill the opening with a background image (gallery).
 */
export default function Arch({ k = 0, className = '', style, children, photo, onClick, frameRef }) {
  return (
    <div ref={frameRef} onClick={onClick} className={('arch ' + className).trim()} style={{ ...archVars(k), ...style }}>
      <div className="op" style={photo ? { background: `url("${photo}") center/cover no-repeat #ffd9a0` } : undefined}>
        {children}
      </div>
    </div>
  );
}
