import React from 'react'
import './projects.css'

function Projects() {
  return (
   <section id='projects'>
    <h1 className='project-head'>My Projects</h1>
    <hr className='line'/>
    <div className='project-deatils'>
        <h3 className='project-title'>Emoji Game</h3>
        <p className='project-description'>Developed responsive Emoji memory game where users can win it by clicking unique emoji each time till all
displayed emojis are clicked. All emojis positions will be randomized after each click.<br/>
● List of Emojis is displayed by using React components, props , lists, conditional rendering, styled using
CSS and randomized emojis placed using event listeners by updating react state.<br/>
● Updated different game states such as emojis list, winning state and losing state by using game state
variable and conditional rendering.</p>
<p className='project-technologies'>Technologies Used : <span className='technologies-names'>React JS, CSS</span></p>

    </div>
   <hr className='line'/>
    <div className='project-deatils'>
        <h3 className='project-title'>Chatbot</h3>
        <p className='project-description'>Developed a mini Chatbot Application which initially wishes user and responds to user if user input matches to
list of answers that chat bot maintains<br/>
● Displayed conversation between user and chatbot using HTML list elements , styled using CSS,
Bootstrap.<br/>
● Displayed user input message using HTML form input element and reply from the chatbot dynamically
in the UI by using JavaScript DOM Operations and Array push method. Implemented response from
Chatbot by using Array filter method.</p>
<p className='project-technologies'>Technologies Used : <span className='technologies-names'>: HTML, CSS, JS, Bootstrap</span></p>

    </div>
   <hr className='line'/>
    <div className='project-deatils'>
        <h3 className='project-title'>Wikipedia Search Application</h3>
        <p className='project-description'>Developed custom wikipedia search application where user can search and view curated results and can see
detailed explanation in wikipedia by clicking on the specific result<br/>
● Displayed list of search results with HTML list elements with hyperlink as url, styled list using CSS,
Bootstrap and implemented responsiveness using Flex properties and CSS Box model.<br/>
● Fetched search results from server asynchronously using fetch GET HTTP API call. When a user clicks
on a particular result, opens the website in a new tab by using the target attribute of the anchor tag in
HTML.</p>
<p className='project-technologies'>Technologies Used : <span className='technologies-names'>HTML, CSS, JS, REST API Calls, Bootstrap</span></p>

    </div>
   </section>
  )
}

export default Projects
