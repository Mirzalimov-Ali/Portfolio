import React, { useRef } from 'react'
import { Link, animateScroll as scroll } from 'react-scroll';
import { AboutContainer, AboutInfo, AboutInfoWrapper, Ball, Ball2, Certificates, CertificatesWrapper, ContactContainer, ContactLeft, ContactRight, ContactWrapper, DownloadCV, Education, EducationBox, EducationContainer, Footer, FooterLine, HomeButton, HomeContainer, HomeLeftContainer, HomeRightContainer, Input, Line, MessageInput, Navbar, NavbarContainer, NavbarTexts, ProjectBox, ProjectWrapper, ProjectsContainer, SendButton, SkillsContainer, SkillsGridWrapper, Year } from './style';

import logo from './assets/logo.webp'
import downloadbutton from './assets/download.svg'

import { Gauge } from '@mui/x-charts/Gauge';

import camper from './assets/camper.png'
import todolist from './assets/todo-list.png'

import cert1 from './assets/알리 프론트엔드1_1.png'
import cert2 from './assets/알리 파이썬1_1.png'
import cert3 from './assets/알리 파이썬2_1.png'
import cert4 from './assets/알리 자바주말_1.png'
import cert5 from './assets/알리 자바주말2_1.png'
import cert6 from './assets/알리 DB주말_1.png'

import emailjs from '@emailjs/browser';

import mail from './assets/mail.svg'
import github from './assets/github.svg'

function Home() {
    const onButtonClick = () => {
        const fileURL = `${process.env.PUBLIC_URL}/Resume.pdf`;
        let alink = document.createElement("a");
        alink.href = fileURL;
        alink.download = "Resume.pdf";
        alink.click();
      };

      const form = useRef();

      const sendEmail = (e) => {
        e.preventDefault();
    
        emailjs
          .sendForm('service_mb94n3r', 'template_6lrw45s', form.current, {
            publicKey: 'd1zNbVrvDH_XPfMWr',
          })
          .then(
            () => {
              console.log('SUCCESS!');
            },
            (error) => {
              console.log('FAILED...', error.text);
            },
          );
      };
  return (
    <div>
        <Navbar>
            <NavbarContainer>
                <div style={{display: "flex", alignItems: "center"}}>
                    <img src={logo} alt="" width={"80px"}/>
                    <h1>Portfolio</h1>
                </div>
                <NavbarTexts>
                    <Link activeClass="active" to="home" spy={true} smooth={true} offset={-70} duration={500}><p>Home</p></Link>
                    <Link activeClass="active" to="about" spy={true} smooth={true} offset={-250} duration={500}><p>About</p></Link>
                    <Link activeClass="active" to="education" spy={true} smooth={true} offset={-200} duration={500}><p>Education</p></Link>
                    <Link activeClass="active" to="skill" spy={true} smooth={true} offset={-200} duration={500}><p>Skill</p></Link>
                    <Link activeClass="active" to="projects" spy={true} smooth={true} offset={-70} duration={500}><p>Projects</p></Link>
                    <Link activeClass="active" to="certificates" spy={true} smooth={true} offset={-70} duration={500}><p>Certificates</p></Link>
                    <Link activeClass="active" to="contact" spy={true} smooth={true} offset={-70} duration={500}><p>Contact</p></Link>
                </NavbarTexts>
            </NavbarContainer>
        </Navbar>

        <HomeContainer id='home'>
            <HomeLeftContainer>
                <p style={{fontSize: "24px"}}>Welcome to my portfolio</p>
                <h1>HELLO I AM <br /> MIRZALIMOV ALI</h1>
                <p style={{color: "#9A9393"}}>Web developer</p>
                <Link activeClass="active" to="contact" spy={true} smooth={true} offset={-70} duration={500}><HomeButton>CONTACT ME</HomeButton></Link>
            </HomeLeftContainer>
            <HomeRightContainer>

            </HomeRightContainer>
        </HomeContainer>

        <AboutContainer id='about'>
            <h1 style={{fontSize: "48px"}}>About Me</h1>
            <p style={{marginTop: '30px', fontSize: "32px"}}>Personal Info</p>
            <AboutInfoWrapper>
                <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <AboutInfo>
                        <p>First name</p>
                        <span>:</span>
                        <p>Ali</p>
                    </AboutInfo>
                    <AboutInfo>
                        <p>Age</p>
                        <span>:</span>
                        <p>14</p>
                    </AboutInfo>
                    <AboutInfo>
                        <p>Freelance</p>
                        <span>:</span>
                        <p>None</p>
                    </AboutInfo>
                    <AboutInfo>
                        <p>Phone</p>
                        <span>:</span>
                        <p style={{width: "140px"}}>+82 10 8384-1651</p>
                    </AboutInfo>
                </div>
                <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
                    <AboutInfo>
                        <p>Last name</p>
                        <span>:</span>
                        <p>Mirzalimov</p>
                    </AboutInfo>
                    <AboutInfo>
                        <p>Nationality</p>
                        <span>:</span>
                        <p>Russia</p>
                    </AboutInfo>
                    <AboutInfo>
                        <p>Address</p>
                        <span>:</span>
                        <p style={{minWidth: "360px"}}>korea, daegu dongu geomsadong 944-1 2 stage</p>
                    </AboutInfo>
                    <AboutInfo>
                        <p>Email</p>
                        <span>:</span>
                        <p>alidev1414@gmail.com</p>
                    </AboutInfo>
                </div>
                <div>
                    <DownloadCV onClick={onButtonClick}>DOWNLOAD CV <img src={downloadbutton} alt="" style={{marginLeft: "30px"}}/></DownloadCV>
                </div>
            </AboutInfoWrapper>
        </AboutContainer>

        <EducationContainer id='education'>
            <h1 style={{fontSize: "48px"}}>Education</h1>
            <Education>
                <div style={{display:"flex", flexDirection: "column", alignItems: "center"}}>
                    <Line/>
                    <Ball/>
                    <Ball2/>
                </div>
                <div style={{display: "flex", flexDirection: "column"}}>
                    <EducationBox>
                        <Year>2023</Year>
                        <h1 style={{fontSize: "24px"}}>KOREA IT ACADEMY</h1>
                        <p>Python, Java, MySQL</p>
                        <p>studied 6-months</p>
                    </EducationBox>
                    <EducationBox style={{marginTop: "50px"}}>
                        <Year>2024</Year>
                        <h1>Be-coder-team A</h1>
                        <p>studied at Be-coder-team A from Muhammad bekzod abdulkhaev</p>
                    </EducationBox>
                </div>
                
            </Education>
        </EducationContainer>

        <SkillsContainer id='skill'>
            <h1 style={{fontSize: "48px"}}>Skills</h1>
            <SkillsGridWrapper>

            <div>
                <Gauge width={150} height={150} value={90} className="custom-gauge" sx={{position: "absolute"}}/>
                <p style={{position: "relative", top: "55px", left: "32px", fontSize: "32px"}}>%</p>
                <h2>HTML</h2>
            </div>
            <div>
                <Gauge width={150} height={150} value={83} className="custom-gauge" sx={{position: "absolute"}}/>
                <p style={{position: "relative", top: "55px", left: "32px", fontSize: "32px"}}>%</p>
                <h2>CSS</h2>
            </div>
            <div>
                <Gauge width={150} height={150} value={79} className="custom-gauge" sx={{position: "absolute"}}/>
                <p style={{position: "relative", top: "55px", left: "32px", fontSize: "32px"}}>%</p>
                <h2>JS</h2>
            </div>
            <div>
                <Gauge width={150} height={150} value={95} className="custom-gauge" sx={{position: "absolute"}}/>
                <p style={{position: "relative", top: "55px", left: "32px", fontSize: "32px"}}>%</p>
                <h2>React</h2>
            </div>
            </SkillsGridWrapper>
        </SkillsContainer>

        <ProjectsContainer id='projects'>
            <h1 style={{fontSize: "48px"}}>Projects</h1>
            <ProjectWrapper>
                <ProjectBox>
                    <a href="https://camper-figma.netlify.app/" target='_blank'><img src={camper} alt="" /></a>
                    <p>Camper</p>
                </ProjectBox>
                <ProjectBox>
                    <a href="https://todo-list-2-ali.netlify.app/" target='_blank'><img src={todolist} alt="" /></a>
                    <p>To-Do list</p>
                </ProjectBox>
            </ProjectWrapper>
        </ProjectsContainer>

        <CertificatesWrapper id='certificates'>
            <h1 style={{fontSize: "48px"}}>Certificates</h1>
            <Certificates>
                <img src={cert1} alt="" />
                <img src={cert2} alt="" />
                <img src={cert3} alt="" />
                <img src={cert4} alt="" />
                <img src={cert5} alt="" />
                <img src={cert6} alt="" />
            </Certificates>
        </CertificatesWrapper>

        <ContactContainer id='contact'>
            <h1 style={{fontSize: "48px"}}>Contact</h1>
            <ContactWrapper>
                <ContactLeft ref={form} onSubmit={sendEmail}>
                    <Input type='text' placeholder='Name' name='username'/>
                    <Input type='email' placeholder='Email' name='email'/>
                    <MessageInput placeholder='Message' name='message'/>
                    <SendButton>Send</SendButton>
                </ContactLeft>
                <ContactRight>
                    <h2>DON’T BE SHY</h2>
                    <p>Feel free to reach out if you have any questions, collaboration opportunities, or just want to connect. I'm always open to new projects and discussions.  </p>
                    <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                        <img src={mail} alt="" />
                        <div style={{display: "flex", flexDirection :"column"}}>
                            <small>Mail me</small>
                            <small>alidev1414@gmail.com</small>
                        </div>
                    </div>
                    <a href="https://github.com/Mirzalimov-Ali"><img src={github} alt="" width={"45px"}/></a>
                </ContactRight>
            </ContactWrapper>
        </ContactContainer>

        <Footer>
            <FooterLine/>
            <p>© 2024 Portfolio. All Rights Reserved.</p>
        </Footer>
    </div>
  )
}

export default Home
