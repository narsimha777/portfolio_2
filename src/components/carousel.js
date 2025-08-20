import React, { Component } from 'react';
import ReactDOM from 'react-dom';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import banking from '../img/banking_img.jpg';
import bookshelf from '../img/bookshelf_QR.jpg'
import mrecommend from '../img/movie_recommender.jpg'

class DemoCarousel extends Component {
    render() {
        return (
            <Carousel>
                <div class="pro1">
                    <a href='https://banking-fullstack.onrender.com/'>
                        <div class='bimgc'>
                            <img class='bimg' src={banking} />
                        </div>
                    </a>
                    <div class='pro1des'>
                        <h1>BANKING</h1>
                        <ul>
                            <li>Tools & technologies used: React, ThreeJS, NLP , PostgreSQL, ExpressJS, PostMan, Render (free cloud services).</li>
                            <li>User Account Management: Allows account creation and access to account details.</li>
                            <li>Banking Operations: Features include deposit, withdrawal, and fund transfer</li>
                            <li>Backend Integration: Stores account data, transaction history, and balances.</li>
                        </ul>
                    </div>
                </div>
                <div class="pro1">
                    <a href="https://boshelfok.netlify.app/">
                        <div class='bimgc2'>
                            <img className="bimg" src={bookshelf} alt="Bookshelf" />
                        </div>
                    </a>
                    <div class='pro1des'>
                        <h1>BOOKSHELF</h1>
                        <ul>
                            <li>Bookshelf Project: A library management system that uses QR codes for book tracking.</li>
                            <li>Tools & technologies used: JavaScript, CSS, React, react-qr-scanner (library).</li>
                            <li>QR Code Integration: Generates and scans QR codes to access book details.</li>
                            <li>Comprehensive Book Data: Provides all relevant information about the book for easy management.</li>
                        </ul>
                    </div>
                </div>
                <div class="pro1">
                    <a href='https://github.com/narsimha777/Movie_Recommender'>
                        <div class='bimgc3'>
                            <img class='bimg' src={mrecommend} />
                        </div>
                    </a>
                    <div class='pro1des'>
                        <h1>MOVIE_RECOMMENDER</h1>
                        <ul>
                            <li>A Movie Recommender System suggests films based on user preferences and ratings.</li>
                            <li>Tools & technologies used: React, SkLearn, Count Vectorization, Fast API</li>
                            <li>Movie Search Functionality: Users can search for a specific movie, and the system retrieves relevant details.</li>
                            <li>Cosine Similarity with Count Vectorization: Converts movie descriptions into numerical vectors.</li>
                        </ul>
                    </div>
                </div>
            </Carousel>
        );
    }
};

// ReactDOM.render(<DemoCarousel />, document.querySelector('.demo-carousel'));
export default DemoCarousel;