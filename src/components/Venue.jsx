import React from "react"
import { C } from '../config';
import { weddingDay, weddingTime } from '../lib/format';

export default function Venue() {
  return (
    <section className="sec venue">
      <div className="in">
        <p className="eyebrow rv">Where hearts unite</p>
        <p className="h2 rv">The Venues</p>
        <div className="vg">
          {C.venues.map((v, i) => {
            const rows = [
              [<img src="https://res.cloudinary.com/df0nrs9wa/image/upload/v1797823559/cel.png" alt="cel" />, 'Celebrations', v.a],
              [<img src="https://res.cloudinary.com/df0nrs9wa/image/upload/v1797823559/loc.png" alt="loc" />, 'Address', v.q],
              [<img src="https://res.cloudinary.com/df0nrs9wa/image/upload/v1797823558/pngwing.com.png" alt="date" />, 'Date', weddingDay()],
              [<img src="https://res.cloudinary.com/df0nrs9wa/image/upload/v1797823559/clo.png" alt="time" />, 'Time', weddingTime()],
            ];
            const href = v.u || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v.q);
            return (
              <div className="card vc rv pop" style={{ '--d': `${i * 0.12}s` }} key={v.n}>
                {(v.imgs || []).map((u, k) => (
                  <img className="vp" src='https://res.cloudinary.com/df0nrs9wa/image/upload/v1797838643/gallery-6-venue.jpg' alt={v.n} key={u} style={k ? { borderRadius: 0 } : undefined} />
                ))}
                <div className="b">
                  <p className="jn">Join us at</p>
                  <h3>Vrindavan Greens</h3>
                  <div className="orn">❖</div>
                  {rows.map(([icon, label, text]) => (
                    <div className="vr" key={label}>
                      <span className="vi">{icon}</span>
                      <span><small>{label}</small>{text}</span>
                    </div>
                  ))}
                  <a className="btn" href={href} target="_blank" rel="noopener noreferrer">Get Directions</a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
