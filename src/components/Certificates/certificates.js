import React from 'react'
import './certificates.css'

function Certificates() {
  return (
   <section id='certificate'>
    <h1 className='cer-head'>Certificate</h1>
    <div className='certificates-details'>
        <h3 className='certifcate-name'>AI TOOLS Certificate</h3>
        <p className='certificate-description'>Certified in AI Tools & ChatGPT Workshop (Be10x): Learned to create presentations in under 5 mins,
analyze data in under 30 mins, and code/debug with AI in under 10 mins.</p>


    </div>
    <hr className='line'/>
     <div className='certificates-details'>
        <h3 className='certifcate-name'>DATA ANALYTICS Certificate</h3>
        <p className='certificate-description'>Certified in Data Analytics Workshop (Power BI): Learned to clean, model, and visualize data using Power
BI, and generate interactive dashboards for actionable business insights.</p>
    </div>
    
   </section>
  )
}

export default Certificates
