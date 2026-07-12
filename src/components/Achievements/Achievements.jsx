import "./Achievements.css";

const achievements = [

{
title:"🏅 National Level Handball Player",
description:"Represented Maharashtra at the 66th National School Handball Championship held in Haryana (2021), showcasing dedication, teamwork, and competitive excellence at the national level."
},

{
title:"🥇 State Level Handball Champion",
description:"Secured the State Handball Championship title, earning the opportunity to represent Maharashtra at the National School Handball Championship."
},

{
title:"🏆 University Handball Player",
description:"Represented Savitribai Phule Pune University (SPPU) in Inter-University Handball Championships from 2023 to 2026, demonstrating consistent performance and team leadership."
},

{
title:"🏅 Four-Time Inter-Zonal Champion",
description:"Won the Inter-Zonal Handball Championship four consecutive times while representing K. K. Wagh Institute of Engineering Education & Research, reflecting consistency and commitment in competitive sports."
},

{
title:"🎖 Associate Editor – Pinnacle Magazine",
description:"Served as Associate Editor for the department magazine 'Pinnacle', contributing creative sketches and supporting the editorial team in publishing the annual edition."
},

{
title:"📜 Technical Certifications",
description:"Earned certifications in Python, Data Science, MySQL, Machine Learning, Power Electronics, and Embedded Systems, strengthening technical expertise and continuous learning."
},

];

function Achievements() {

return (

<section className="achievements" id="achievements" data-aos="fade-up">

<h4>Highlights</h4>

<h2>Achievements</h2>

<div className="achievement-container">

{

achievements.map((item,index)=>(

<div className="achievement-card" key={index}>

<h3>{item.title}</h3>

<p>{item.description}</p>

</div>

))

}

</div>

</section>

);

}

export default Achievements;