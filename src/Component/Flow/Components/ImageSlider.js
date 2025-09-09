import React, { useState, useEffect } from 'react';
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";
import IconButton from '@mui/material/IconButton';

// ImageSlider Component
const ImageSlider = ({ images, interval = 3000 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('right');
  const totalImages = images.length;

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const nextSlide = () => {
    setDirection('right');
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
  };

  const prevSlide = () => {
    setDirection('left');
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalImages) % totalImages);
  };

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 'right' : 'left');
    setCurrentIndex(index);
  };

  // Inline Styles
  const sliderStyle = {
    position: 'relative',
    maxWidth: '600px',
    margin: 'auto',
    overflow: 'hidden',
    borderRadius: '20px',
    height: '30rem'
  };

  const sliderImagesStyle = {
    borderRadius: '20px',
    display: 'flex',
    transition: 'transform 0.5s ease-in-out',
    transform: `translateX(${-currentIndex * 100}%)`,
    height: '100%'
  };

  const slideStyle = {
    borderRadius: '20px',
    minWidth: '100%',
    transition: 'transform 0.5s ease',
     height: '100%'
  };

  const imgStyle = {
    width: '100%',
    display: 'block',
    borderRadius: '20px',
    height: '100%'
  };

  const buttonStyle = {
    cursor: 'pointer',
    transition: '0.6s ease',
    userSelect: 'none',
    color: '#fff',
    fontSize: '22px'
  };

  const prevButtonStyle = {
    ...buttonStyle,
    left: '0',
    borderRadius: '3px 0 0 3px',
  };

  const nextButtonStyle = {
    ...buttonStyle,
    right: '0',
    borderRadius: '0 3px 3px 0',
  };

  const dotStyle = {
    cursor: 'pointer',
    height: '12px',
    width: '12px',
    margin: '0 2px',
    backgroundColor: '#bbb',
    borderRadius: '50%',
    display: 'inline-block',
    transition: 'background-color 0.6s ease',
  };

  const activeDotStyle = {
    ...dotStyle,
    backgroundColor: '#5be49b',
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    position: "absolute",
    zIndex: 1,
    width: "100%",
    padding: "20px"
  }
  const btnContainerStyle = {
    display: "flex",
    // gap: '10px'
  }

  return (
    <div style={sliderStyle}>
      <div style={containerStyle}>
        <div>
          {images.map((_, index) => (
            <span
              key={index}
              style={index === currentIndex ? activeDotStyle : dotStyle}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>
        <div style={btnContainerStyle}>

          <IconButton aria-label="left" color="primary">
            <MdOutlineKeyboardArrowLeft style={prevButtonStyle} onClick={prevSlide} />
          </IconButton>
          <IconButton aria-label="right" color="primary">
            <MdOutlineKeyboardArrowRight style={nextButtonStyle} onClick={nextSlide} />
          </IconButton>
        </div>
      </div>
      <div
        style={{
          ...sliderImagesStyle,
          transform: `translateX(${direction === 'right' ? -currentIndex * 100 : (totalImages - currentIndex) * -100}%)`,
        }}
      >
        {images.map((image, index) => (
          <div style={slideStyle} key={index}>
            <img src={image.url} alt={`Slide ${index}`} style={imgStyle} />
          </div>
        ))}
      </div>

    </div>
  );
};

export default ImageSlider;
