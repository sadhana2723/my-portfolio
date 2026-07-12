import "./Projects.css";

import ecommerce from "../../assets/Image/ecommerce.png";
import customer from "../../assets/Image/customer.png";
import hmi from "../../assets/Image/hmi.jpeg";
import ml from "../../assets/Image/ml.png";

const projects = [

{
image:ecommerce,
title:"Saree E-Commerce Website",

description:"Developed a responsive full-stack e-commerce platform with user authentication, product management, shopping cart, and admin dashboard to provide a seamless online shopping experience.",

tech:["React.js",
"Node.js",
"Express.js",
"MongoDB",
"HTML",
"CSS"],

// github:"#",

// demo:"#"

},

{

image:customer,

title:"Customer Management System",

description:"Designed and developed a CRUD-based web application to efficiently manage customer records with features like add, update, delete, search, and sort using PHP and MySQL.",

tech:["PHP",
"MySQL",
"Bootstrap",
"HTML",
"CSS"],

// github:"#",

// demo:"#"

},

{

image:hmi,

title:"HMI Display",

description:"Built an interactive Human Machine Interface (HMI) using STM32 and TouchGFX for real-time monitoring and control of industrial parameters with a user-friendly graphical interface.",

tech:["STM32","TouchGFX","Embedded C"],

// github:"#",

// demo:"#"

},

{

image:ml,

title:"ML Defect Detection",

description:"Developed a machine learning model for automated surface damage detection using image processing techniques to improve inspection accuracy and reduce manual effort.",

tech:["Python",
"TensorFlow",
"OpenCV",
"NumPy"],

// github:"#",

// demo:"#"

}

];

function Projects(){

return(

    <section className="projects" id="projects" data-aos="fade-up">

        <h4>My Work</h4>

        <h2>Featured Projects</h2>

            <div className="project-grid">{

                projects.map((project,index)=>(

                    <div className="project-card" key={index}>

                        <img src={project.image} alt={project.title}/>

                        <div className="project-content">

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                                <div className="tech-stack">                

                                {

                                    project.tech.map((tech,index)=>(

                                        <span key={index}>{tech}</span>

                                    ))

                                }

                                </div>

                               {/* <div className="project-btns"> */}

                                    {/* <a href={project.github}>GitHub</a> */}

                                    {/* <a href={project.demo}>Live Demo</a> */}

                                {/* </div> */}

                            </div>

                        </div>

                ))

            }

            </div>

    </section>

)

}

export default Projects;