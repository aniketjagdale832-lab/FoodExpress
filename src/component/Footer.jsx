import React from 'react'
import './Footer.css'

const Footer = () => {
    return (
        <>
            <div>
                <footer class="footer-section">
                    <div class="footer-container">
                        <div class="footer-box">
                            <h2>🍴 Food <span>Express</span></h2>
                            <p>
                                Delicious food delivered fast to your doorstep.
                                Order your favorite meals anytime, anywhere.
                            </p>
                        </div>

                        <div class="footer-box">
                            <h3>Company </h3>
                            <p>About Us</p>
                            <p>Food Express Corporate</p>
                            <p>Creers</p>
                            <p>Team</p>
                            <p>Food Express One</p>

                        </div>
                        <div class="footer-box">
                            <h3>Contact Us </h3>
                            <p>Help & Support</p>
                            <p>📍 Maharashtra, India</p>
                            <p>📞 +91 98765 43210</p>
                            <p>✉ foodexpress@gmail.com</p>


                        </div>
                        <div class="footer-box">
                            <h3>Legal </h3>
                            <p>Tearms & condtion</p>
                            <p>Cookies Policy</p>
                            <p>Privacy policy</p>


                        </div>
                        <div class="footer-box">
                            <h3>Available in </h3>
                            <p>Pune</p>
                            <p>Mumbai</p>
                            <p>Delhi</p>


                        </div>
                        <div class="footer-box">
                            <h3>Life at Food Express </h3>
                            <p>Explore With Food Express</p>
                            <p>Food Express News</p>



                        </div>
                        <div class="footer-box gap-3">
                            <h3>Follow Us</h3>
                            <div className="d-flex gap-3">
                                <i className="bi bi-instagram fs-3"></i>
                                <i className="bi bi-facebook fs-3"></i>
                                <i className="bi bi-youtube fs-3"></i>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>© 2026 Food Express. All Rights Reserved.</p>
                    </div>

                </footer>

            </div>
        </>
    )
}

export default Footer