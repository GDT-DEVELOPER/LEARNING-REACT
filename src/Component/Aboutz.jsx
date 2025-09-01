import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import ProgressBar from 'react-bootstrap/ProgressBar';
import photo from './../../assets/Image (1).png';



const About = () => {
    const link = "https://www.facebook.com";
const html = 100;
const css = 10;
const react = 50;
  return (
    <section id='about' className='...'>
      <Container fluid>
        <div className='...'>
          <h2 className='...'>ABOUT US</h2>
          <p className='...'>Lorem, ipsum dolor--</p>
        </div>

        <Row>
          <Col sm={6}>
            <Image src={photo} fluid />
          </Col>

        
          <Col sm={6}>
            <div className="">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Dolor, tenetur quam? Porro ipsum dolor sit amet consectetur 
                adipisicing elit. Nostrum, repudiandae alias.
              </p>
              <a href={link} target='_blank'>Facebook</a>
              <h4>HTML</h4>
              <ProgressBar variant="success" now={html} label={`${html}%`} />
              <h4>CSS</h4>
              <ProgressBar variant="danger" now={css} label={`${css}%`} />
              <h4>REACT</h4>
              <ProgressBar variant="info" now={react} label={`${react}%`} />
            </div>

          </Col>
        </Row>
      </Container>
    </section>
  );
};



export default About;