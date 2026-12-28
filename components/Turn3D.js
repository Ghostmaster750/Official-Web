"use client";
// The button on a product photo that opens the 3D model beside the ratings
export default function Turn3D() { return <button type="button" className="btn turn3d" onClick={() => dispatchEvent(new Event("show-3d"))}><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg><b><span>Turn it in </span>3D</b></button>; }
