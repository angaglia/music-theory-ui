export const SOURCE_CHECK_DATE='2026-12-03';
export const SOURCES=[
 {url:'https://www.pianoscales.org/major.html',title:'Piano Major Scales',supports:'One-octave major fingering examples',status:'verified-working',method:'Page retrieved; relevant fingering tables inspected'},
 {url:'https://www.pianoscales.org/minor.html',title:'Piano Minor Scales',supports:'One-octave natural-minor fingering examples',status:'verified-working',method:'Page retrieved; relevant fingering tables inspected'},
 {url:'https://www.pianoscales.org/minor-harmonic.html',title:'Harmonic Minor Scales',supports:'One-octave harmonic-minor fingering examples',status:'verified-working',method:'Page retrieved; relevant fingering tables inspected'},
 {url:'https://musictheory.pugetsound.edu/mt21c/MajorKeySignatures.html',title:'Major Key Signatures — Robert Hutchinson',supports:'Signature counts, accidental order, circle directions and mnemonic context',status:'verified-working',method:'Page retrieved; section 2.3 inspected'},
 {url:'https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/state',title:'BaseAudioContext: state property — MDN',supports:'Audio states and iOS interruption handling',status:'verified-working',method:'URL retrieved; current audio-state documentation inspected'}
].map(source=>({...source,lastChecked:SOURCE_CHECK_DATE}));
