import { useEffect } from 'react';

const track = () => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag('event', 'conversion', {
      send_to: 'AW-18068683245/REPLACE_WITH_YOUR_LABEL'
    });
  }
};

export default function Home() {
  return (
    <div style={{fontFamily:'Arial', color:'white'}}>

      <div style={{
        position:'relative',
        height:'100vh',
        overflow:'hidden'
      }}>
        <video autoPlay muted loop playsInline
          style={{
            position:'absolute',
            width:'100%',
            height:'100%',
            objectFit:'cover'
          }}>
          <source src="https://www.w3schools.com/howto/rain.mp4" type="video/mp4" />
        </video>

        <div style={{
          position:'absolute',
          top:0,left:0,right:0,bottom:0,
          background:'rgba(0,0,0,0.6)',
          display:'flex',
          flexDirection:'column',
          justifyContent:'center',
          alignItems:'center',
          textAlign:'center',
          padding:'20px'
        }}>
          <h1 style={{fontSize:'40px'}}>🚍 NOW HIRING</h1>
          <h2>$35 - $45 / Hour</h2>
          <p>School Bus Drivers • Flexible Schedule • Paid Training</p>

          <div style={{marginTop:'20px', width:'100%', maxWidth:'300px'}}>
            <a href="#" onClick={track}
              style={{display:'block',padding:'15px',background:'yellow',color:'black',marginBottom:'10px',borderRadius:'8px'}}>
              Apply Now
            </a>

            <a href="tel:7274400348" onClick={track}
              style={{display:'block',padding:'15px',background:'black',color:'white',marginBottom:'10px',borderRadius:'8px'}}>
              Call Now
            </a>

            <a href="mailto:PremierShine90@usa.com" onClick={track}
              style={{display:'block',padding:'15px',background:'gray',color:'white',borderRadius:'8px'}}>
              Email Us
            </a>
          </div>
        </div>
      </div>

      <section style={{padding:'40px',textAlign:'center',background:'#111'}}>
        <h2>Why Join PRIMEPATH DELIVERY?</h2>
        <p>✔ Weekly Pay • ✔ Flexible Hours • ✔ Multi-State Opportunities • ✔ Fast Hiring</p>
      </section>

    </div>
  );
}
