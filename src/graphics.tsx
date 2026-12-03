export function Ball(){return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#fffdf3" stroke="currentColor" strokeWidth="3"/><g fill="currentColor"><path d="m32 19 12 9-5 14H24l-5-14zM6 20l11-9 5 3-5 11-11 4zm37-8 4-4 11 11-1 9-8-4zM9 44l9 2 7 10-4 3-11-8zm35 9 4-10 11-4-2 11-9 7zM27 4l12 1 5 6-11 3-10-4z"/></g><path d="m33 13-1 7m-15 4 4 5m23-1 7-5m-13 17 8 8m-21-8-9 8" stroke="currentColor" strokeWidth="2"/></svg>}
export function Icon({name}:{name:string}){const paths:Record<string,JSX.Element>={
clock:<><circle cx="12" cy="14" r="8"/><path d="M12 9v5l3 2M9 2h6m-3 0v4m6 1 2-2"/></>,
hand:<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 5-3 7-7 7-3 0-5-2-7-5l-3-5c-1-2 1-3 3-1l2 2z"/>,
miss:<><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/></>,
bolt:<path d="m14 2-10 12h7l-1 8 10-13h-7z"/>,
cup:<><path d="M7 3h10v5c0 8-10 8-10 0zM7 5H3v2c0 4 3 5 5 5m9-7h4v2c0 3-2 5-5 5m-4 2v5m-4 2h8"/></>,
sound:<><path d="M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14"/></>,
mute:<><path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/></>,
play:<path d="m7 4 13 8-13 8z" fill="currentColor"/>,
mic:<><rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v4m-4 0h8"/></>}
return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>}
export function Markings(){return <svg className="markings" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><rect x="28" y="23" width="944" height="354"/><path d="M500 23v354M28 100h111v200H28m0-148h42v96H28m944-148H861v200h111m0-148h-42v96h42"/><circle cx="500" cy="200" r="69"/><path d="M139 154q55 46 0 92m722-92q-55 46 0 92M28 36q13 0 13-13m918 0q0 13 13 13M28 364q13 0 13 13m918 0q0-13 13-13"/></g><g fill="currentColor"><circle cx="500" cy="200" r="4"/><circle cx="110" cy="200" r="3"/><circle cx="890" cy="200" r="3"/></g></svg>}
