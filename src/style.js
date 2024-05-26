import styled from "styled-components";
import backGround from './assets/user-background.png'

export const Navbar = styled.div`
    width: 100vw;
    position: fixed;
    top: 0;
    background: #000606;
    z-index: 1000;
`

export const NavbarContainer = styled.div`
    margin: auto;
    width: 1400px;
    justify-content: space-between;
    display: flex;
    align-items: center;
    padding: 20px 0;
    h1 {
        color: white;
    }
`

export const NavbarTexts = styled.div`
    display: flex;
    gap: 26px;
    font-size: 18px;
    color: #9A9393;
    & :hover {
        color: #13F3A7;
        cursor: pointer;
    }
`

export const HomeContainer = styled.div`
    display: flex;
    padding-top: 200px;
    justify-content: space-between;
    align-items: center;
    margin: auto;
    max-width: 1400px;
    height: 500px;
    /* padding-right: 200px; */
`

export const HomeLeftContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
    color: white;
`

export const HomeButton = styled.button `
    border-radius: 10px;
    border: 2px solid #0FE1C2;
    background: rgba(217, 217, 217, 0.00);
    width: 205px;
    height: 66px;
    flex-shrink: 0;
    color: white;
    font-size: 20px;
    cursor: pointer;
    text-transform: uppercase;
    margin-top: 30px;
    &:hover {
        background: #0FE1C2;
        box-shadow: 0 1px 14px 0 #0FE1C2;
    }
`

export const HomeRightContainer = styled.div`
    background-image: url(${backGround});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    margin-top: 100px;
    width: 600px;
    height: 600px;
`

export const AboutContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 1400px;
    margin: auto;
    margin-top: 200px;
    color: white;
`

export const AboutInfoWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 50px;
    margin-top: 30px;
`

export const AboutInfo = styled.div`
    display: flex;
    p {
        width: 120px;
    }
    span {
        width: 30px;
    }
`


export const DownloadCV = styled.button`
    border-radius: 30px;
    border: 3px solid #0FE1C2;
    background: rgba(217, 217, 217, 0.00);
    font-size: 20px;
    color: white;
    display: flex;
    align-items: center;
    width: 269px;
    height: 52px;
    flex-shrink: 0;
    justify-content: center;
    cursor: pointer;
    transition: 0.5s;
    &:hover {
        color: #0FE1C2;
        transform: scale(1.1);
        transition: 0.5s;
    }
`

export const EducationContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 1400px;
    margin: auto;
    margin-top: 200px;
    color: white;
`

export const Education = styled.div`
    display: flex;
    justify-content: center;
    gap: 50px;
    margin-top: 30px;
`

export const Line = styled.div`
    width: 12px;
    height: 408px;
    background: #0FE1C2;
    position: absolute;
`

export const Ball = styled.div`
    width: 36px;
    height: 36px;
    background: #0FE1C2;
    border-radius: 50%;
    position: relative;
    top: 0;
    margin-top: -20px;
`

export const Ball2 = styled.div`
    width: 36px;
    height: 36px;
    background: #0FE1C2;
    border-radius: 50%;
    position: relative;
    top: 200px;
    margin-top: -20px;
`

export const EducationBox = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: -20px;
`

export const Year = styled.div`
    width: 121px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 5px;
    background: #031E1E;    
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 700;
`

export const SkillsContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 1400px;
    margin: auto;
    margin-top: 200px;
    color: white;
`

export const SkillsGridWrapper = styled.div`
    display: grid;
    /* justify-content: center; */
    justify-items: center;
    margin-top: 30px;
    grid-template-columns: repeat(4, 1fr);
    color: white;
    div {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    div h2 {
        margin-top: 100px;
        /* margin-left: 40px; */
    }
`

export const ProjectsContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 1400px;
    margin: auto;
    color: white;
    margin-top: 200px;
`

export const ProjectWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 60px;
`

export const ProjectBox = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    img {
        width: 400px;
        height: 300px;
        border-radius: 15px;
        transition: 1s;
        &:hover {
            transform: scale(1.1);
            transition: 0.5s;
        }
    }
    p {
        font-size: 30px;
    }
`

export const CertificatesWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding-top: 200px;
    width: 1400px;
    margin: auto;
    color: white;
`

export const Certificates = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    width: 1300px;
    margin: auto;
    margin-top: 30px;
    gap: 20px;
    img {
        width: 400px;
    }
`


export const ContactContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 80px;
    padding-top: 200px;
    color: white;
    width: 1400px;
    margin: auto;
`

export const ContactWrapper = styled.div`
    display: flex;
    width: 90%;
    justify-content: space-between;
`

export const ContactLeft = styled.form`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
`

export const Input = styled.input`
    width: 400px;
    height: 50px;
    color: white;
    padding: 0 20px;
    border-radius: 10px;
    border: 3px solid #FFF;
    background: rgba(217, 217, 217, 0.00);
    font-size: 20px;
    &::placeholder {
        color: #FFF;
    }
    &:focus {
        outline: none;
    }
`

export const MessageInput = styled.textarea`
    width: 400px;
    height: 150px;
    color: white;
    padding: 0 20px;
    border-radius: 10px;
    border: 3px solid #FFF;
    background: rgba(217, 217, 217, 0.00);
    font-size: 20px;
    font-family: sans-serif;
    resize: none;
    &::placeholder {
        color: #FFF;
    }
    &:focus {
        outline: none;
    }
`

export const SendButton = styled.button`
    width: 100px;
    height: 40px;
    border-radius: 10px;
    border: 3px solid #0FE1C2;
    background: rgba(15, 225, 194, 0.00);
    cursor: pointer;
    color: white;
    font-size: 20px;
    &:hover {
        background: #0FE1C2;
        color: black;
        box-shadow: 0 1px 14px 0 #0FE1C2;
    }
`

export const ContactRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 30px;
    p {
        width: 500px;
    }
`

export const Footer = styled.div`
    width: 1500px;
    margin: auto;
    display: flex;
    flex-direction: column;
    gap: 50px;
    margin-top: 100px;
    p {
        color: white;
        margin: auto;
    }
`

export const FooterLine = styled.div`
    width: 100%;
    height: 1px;
    background: white;
`