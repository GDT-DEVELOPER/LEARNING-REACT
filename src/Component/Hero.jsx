import Carousel from 'react-bootstrap/Carousel';

import img1 from './../assets/facebook.png';
import img2 from './../assets/instagram.png';
import img3 from './../assets/whatsapp.png';
 
const slide = [
    {Image: img1, caption: "First slide label", description: "Nulla vitae elit libero, a pharetra augue mollis interdum."},
    {Image: img2, caption: "Second slide label", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."},
    {Image: img3, caption: "Third slide label", description: "Praesent commodo cursus magna, vel scelerisque nisl consectetur."}
]


const Hero = () => {
  return (
    <Carousel>
     {slide.map((slide, index) => (
        <Carousel.Item key={index}>  
     <img src={slide.Image} alt={`slide-${index}`} className='w-100 d-block' style={{height:"400px" , width:"100px" , objectFit:"cover"}} />
            <Carousel.Caption>
                <h3>{slide.title}</h3>
                <p>{slide.content}</p>
                <a href={slide.Link} className='btn btn-primary'> click me</a>
                </Carousel.Caption>
        </Carousel.Item>
      )
     )
     }
     </Carousel>
  )
}

export default Hero;


