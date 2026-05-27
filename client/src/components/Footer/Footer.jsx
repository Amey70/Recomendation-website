import React from "react";
import "./Footer.scss";
import { FaLocationArrow,FaMobileAlt,FaEnvelope } from "react-icons/fa";
import Payment from "../../assets/payments.png";

const Footer = () => {
    return ( <footer className="footer">
        <div className="footer-content">
            <div className="col">
                <div className="title">About</div>
                <div className="text">A website that allows people to buy and sell physical goods, 
                services,and digital products over the internet rather than at a brick-and-mortar location.
                </div>
            </div>
            <div className="col">
                <div className="title">Contact</div>
                <div className="c-items">
                    <FaLocationArrow/>
                    <div className="text">
                        KAYALLOREAM,THANE ROAD,GOA 10032
                    </div>
                </div>
            </div>
            <div className="c-items">
                    <FaMobileAlt/>
                    <div className="text">Phone: 0245 0231 0124</div>
                </div>
                <div className="c-items">
                    <FaEnvelope/>
                    <div className="text">Email:Easy-Buy@gmail.com</div>
                </div>
            <div className="col">
                <div className="title">Categories</div>
                <span className="text">HeadPhones</span>
                <span className="text">Smart-Watches</span>
                <span className="text">BLuetooth-Speaker</span>
                <span className="text">Wireless-Earbud</span>
                <span className="text">Hoem Theater</span>
                <span className="text">Projector</span>
                
            </div>
            <div className="col">
                <div className="title">Pages</div>
                <span className="text">HOME</span>
                <span className="text">ABOUT</span>
                <span className="text">Privacy Policy</span>
                <span className="text">Returns</span>
                <span className="text">Terms and Condition</span>
                <span className="text">Contact us</span>
            </div>
        </div>
        <div className="botton-bar">
            <div className="botton-bar-content">
                <div className="text">
                    Easy-buy 2023 Created by Amey Chouugle
                </div>
                <img src={Payment}/>
            </div>
        </div>
    </footer>
    );
};

export default Footer;
