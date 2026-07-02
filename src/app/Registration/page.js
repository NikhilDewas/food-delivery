"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useRef, useState } from 'react';

const page = () => {
    return (
        <>
            <div className="nav-section">
                <div className="container">
                    <div className="navbar">
                        <div>
                            <Image
                                src="/images/logo1.png"
                                width={190}
                                height={70}
                                alt="Company logo"
                                className="logo"
                            />
                        </div>
                        <div className="menu-items">
                            <div className="drop-box">
                                <div className="dropdown">
                                    <button className="dropbtn">Home Page</button>
                                    <div className="dropdown-content">
                                        <a href="#">Column 1</a>
                                        <a href="#">Main Home</a>
                                        <a href="#">Home 1</a>
                                        <a href="#">Home 2</a>
                                        <a href="#">Home 3</a>
                                        <a href="#">Home 4</a>
                                    </div>
                                </div>
                                <div>
                                    <Image
                                        src="/images/down-arrow.png"
                                        width={10}
                                        height={10}
                                        alt="Company logo"
                                    />
                                </div>
                            </div>
                            <div className="drop-box">
                                <div className="dropdown">
                                    <button className="dropbtn">Registration</button>
                                    <div className="dropdown-content">
                                        <a href="Registration">Contact Us</a>
                                    </div>
                                </div>
                                <div>
                                    <Image
                                        src="/images/down-arrow.png"
                                        width={10}
                                        height={10}
                                        alt="Company logo"
                                    />
                                </div>
                            </div>
                            <div>
                                <a href="/blog" className='nav'>Blog</a>
                            </div>
                            <div>
                                <a href="vendors" className='nav'>All Vendors</a>
                            </div>
                            <div className='check-box'>
                                <div>
                                    <a href='#' className='nav'>Select Location</a>
                                </div>
                                <div>
                                    <select className='checkbox'>
                                        <option value="0"></option>
                                        <option value="1">Lahore</option>
                                        <option value="2">NY 10011</option>
                                        <option value="3">Abu Dhabi</option>
                                        <option value="3">Oaxaca</option>
                                        <option value="3">London</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className='nav-btn-box'>
                            <div>
                                <Image
                                    src="/images/user.png"
                                    width={30}
                                    height={30}
                                    alt="Company logo"
                                />
                            </div>
                            <div>
                                <a href='/Search' className='nav-btn'>Restaurent Search</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="contact-banner">
                <div className="container">
                    <div className="contact-banner-box">
                        <div className="contact-btn-box">
                            <a href="#" className="contact-banner-btn">Contact Us</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="contact-section">
                <div className="container">
                    <div className="contact-section_wr">
                        <div className="login-box">
                            <div className="login-header">
                                <div>
                                    <Image
                                        src="/images/form-icon1.png"
                                        width={45}
                                        height={45}
                                        alt="Company logo"
                                        className="form-icon1"
                                    />
                                </div>
                                <div>
                                    <h1 className="form-head">Email Address</h1>
                                    <p className="form-para">info@foodotagexample.com</p>
                                </div>
                            </div>
                            <div className="login-header">
                                <div>
                                    <Image
                                        src="/images/form-icon2.png"
                                        width={45}
                                        height={45}
                                        alt="Company logo"
                                        className="form-icon1"
                                    />
                                </div>
                                <div>
                                    <h1 className="form-head">Contact</h1>
                                    <p className="form-para">+786-555-012 or +856-457-1</p>
                                </div>
                            </div>
                            <div className="login-header">
                                <div>
                                    <Image
                                        src="/images/form-icon3.png"
                                        width={45}
                                        height={45}
                                        alt="Company logo"
                                        className="form-icon1"
                                    />
                                </div>
                                <div>
                                    <h1 className="form-head">Location</h1>
                                    <p className="form-para">38 Sardinella, 2nd Eden walk</p>
                                </div>
                            </div>
                            <div className="login-header">
                                <div>
                                    <Image
                                        src="/images/form-icon4.png"
                                        width={45}
                                        height={45}
                                        alt="Company logo"
                                        className="form-icon1"
                                    />
                                </div>
                                <div>
                                    <h1 className="form-head">Timing</h1>
                                    <p className="form-para">Sunday-Fri: 7 AM – 6 PM</p>
                                </div>
                            </div>
                        </div>
                        <div className="form-box">
                            <div className="form-zone">
                                <div className="form-header">
                                    <h1 className="form-head2">Get In Touch</h1>
                                    <p className="form-para2">Feel free to reach out if you need any information or assistance. We’re here to help and answer any questions you may have!</p>
                                </div>
                                <div className="form-input">
                                    <div>
                                        <input type="text" placeholder="Type Your Full Name Here" className="form1" />
                                    </div>
                                    <div>
                                        <input type="text" placeholder="Type Your Email Here" className="form1" />
                                    </div>
                                    <div>
                                        <input type="text" placeholder="Type Your Comment Here..." className="form2" />
                                    </div>
                                </div>
                                <div className="form-btn-box">
                                    <a href="#" className="form-btn">Submit Now</a>
                                </div>
                            </div>
                            <div>
                                <Image
                                    src="/images/contact.png"
                                    width={631}
                                    height={690}
                                    alt="Company logo"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="vendor-section">
                <div className="container">
                    <div className="vendor-section_wr">
                        <div>
                            <ul className="vendor-menu">
                                <li className="nav4-box"><a href="#" className="nav4">Plans</a></li>
                                <li className="nav4-box_1"><a href="#" className="nav4_1">Registration</a></li>
                                <li className="nav4-box_1"><a href="#" className="nav4_1">Confirmation</a></li>
                                <li className="nav4-box_1"><a href="#" className="nav4_1">Thank You</a></li>
                            </ul>
                        </div>
                        <div className="vendor-box">
                            <div className="vendor1">
                                <div className="vendor-header-box">
                                    <h1 className="vendor-head1">Basic Plan</h1>
                                    <div className="vendor-btn-zone">
                                        <a href="#" className="vendor-btn">£15.00</a>
                                    </div>
                                    <div>
                                        <h1 className="vendor-head2">One time payment</h1>
                                        <p className="vendor-para1">There are many variations of passages of Lorem Ipsum Its but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                                    </div>
                                </div>
                                <div className="vender-para-box">
                                    <p className="vendor-para2">Promote Product 200</p>
                                    <p className="vendor-para3">GET STARTED</p>
                                </div>
                            </div>
                            <div className="vendor2">
                                <div className="vendor-header-box">
                                    <h1 className="vendor-head1">Standard</h1>
                                    <div className="vendor-btn-zone">
                                        <a href="#" className="vendor-btn2">£30.00</a>
                                    </div>
                                    <div>
                                        <h1 className="vendor-head2">One time payment</h1>
                                        <p className="vendor-para1">There are many variations of passages of Lorem Ipsum Its but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                                    </div>
                                </div>
                                <div className="vender-para-box">
                                    <p className="vendor-para2">Promote Product 400</p>
                                    <p className="vendor-para3">GET STARTED</p>
                                </div>
                            </div>
                            <div className="vendor1">
                                <div className="vendor-header-box">
                                    <h1 className="vendor-head1">Premium</h1>
                                    <div className="vendor-btn-zone">
                                        <a href="#" className="vendor-btn">£45.00</a>
                                    </div>
                                    <div>
                                        <h1 className="vendor-head2">One time payment</h1>
                                        <p className="vendor-para1">There are many variations of passages of Lorem Ipsum Its but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                                    </div>
                                </div>
                                <div className="vender-para-box">
                                    <p className="vendor-para2">Promote Product 600</p>
                                    <p className="vendor-para3">GET STARTED</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-section">
                <div className="container">
                    <div className="footer-section_wr">
                        <div className="footer-box">
                            <div className="logo-box">
                                <div>
                                    <Image
                                        src="/images/logo1.png"
                                        width={190}
                                        height={70}
                                        alt="Company logo"
                                        className="logo"
                                    />
                                </div>
                                <div>
                                    <p className="footer-para">One is to focus on the quality of your meat. If you can call out organic beef, sustainable farming.</p>
                                </div>
                                <div className="phone-box">
                                    <div>
                                        <p className="phone">Phone:</p>
                                    </div>
                                    <div>
                                        <p className="phone-no">+92300-400-2333</p>
                                    </div>
                                </div>
                                <div className="email-box">
                                    <div>
                                        <p className="email">Email:</p>
                                    </div>
                                    <div>
                                        <p className="phone-no">restaurant@gmail.com</p>
                                    </div>
                                </div>
                                <div className="footer-icons">
                                    <div>
                                        <Image
                                            src="/images/facebook.png"
                                            width={20}
                                            height={20}
                                            alt="Company logo"
                                        />
                                    </div>
                                    <div>
                                        <Image
                                            src="/images/twitter.png"
                                            width={20}
                                            height={20}
                                            alt="Company logo"
                                        />
                                    </div>
                                    <div>
                                        <Image
                                            src="/images/linkedin.png"
                                            width={20}
                                            height={20}
                                            alt="Company logo"
                                        />
                                    </div>
                                    <div>
                                        <Image
                                            src="/images/youtube.png"
                                            width={27}
                                            height={27}
                                            alt="Company logo"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="box">
                                <div>
                                    <h1 className="footer-heading">Our Services</h1>
                                </div>
                                <div>
                                    <ul className="menu-items_1">
                                        <li><a href="#" className="nav2">All Vendors</a></li>
                                        <li><a href="#" className="nav2">Blog</a></li>
                                        <li><a href="#" className="nav2">Home 4</a></li>
                                        <li><a href="#" className="nav2">Home 6</a></li>
                                        <li><a href="#" className="nav2">Home 7</a></li>
                                    </ul>
                                </div>
                            </div>
                            <div className="box">
                                <div>
                                    <h1 className="footer-heading">Latest News</h1>
                                </div>
                                <div className="menu-box">
                                    <div>
                                        <Image
                                            src="/images/image5.jpg"
                                            width={70}
                                            height={70}
                                            alt="Company logo"
                                            className="image5"
                                        />
                                    </div>
                                    <div>
                                        <p className="nav3">Grilled Chicken & kabab with tomato Sauce</p>
                                        <p className="footer-para2">March 19, 2021</p>
                                    </div>
                                </div>
                                <div className="menu-box_1">
                                    <div>
                                        <Image
                                            src="/images/image6.jpg"
                                            width={70}
                                            height={70}
                                            alt="Company logo"
                                            className="image5"
                                        />
                                    </div>
                                    <div>
                                        <p className="nav3_1">Hot & Air Fryer Creamy Chicken Bolls</p>
                                        <p className="footer-para2">March 19, 2021</p>
                                    </div>
                                </div>
                            </div>

                            <div className="box">
                                <div>
                                    <h1 className="footer-heading">Our Services</h1>
                                </div>
                                <div>
                                    <ul className="menu-items_1">
                                        <li><a href="#" className="nav2">All Vendors</a></li>
                                        <li><a href="#" className="nav2">Home 5</a></li>
                                        <li><a href="#" className="nav2">Home 6</a></li>
                                        <li><a href="#" className="nav2">Home 7</a></li>
                                        <li><a href="#" className="nav2">Pricing Plan</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h1 className="last-head">Copyright 2025 © Theme Created By Scriptsbundle All Rights Reserved</h1>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default page
