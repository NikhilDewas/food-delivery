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
                                <a href="Vendors" className='nav'>All Vendors</a>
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

            <div className="search-section">
                <div className="container">
                    <div className="search-section_wr">
                        <div>
                            <h1 className="search-head1">Categories</h1>
                        </div>
                        <div className="flex-menu">
                            <div className="flex-arrow">
                                <div className="arrow1">
                                    <Image
                                        src="/images/left-arrow.png"
                                        width={18}
                                        height={18}
                                        alt="arrow icon"
                                    />
                                </div>
                                <div>
                                    <h1 className="search-head2">Burgers</h1>
                                </div>
                            </div>
                            <div>
                                <h1 className="search-head3">Chicken</h1>
                            </div>
                            <div className="flex-arrow">
                                <div>
                                    <h1 className="search-head3">Mexican</h1>
                                </div>
                                <div className="arrow1">
                                    <Image
                                        src="/images/right-arrow.png"
                                        width={18}
                                        height={18}
                                        alt="arrow icon"
                                    />
                                </div>
                            </div>
                        </div>
                        <h1 className="search-mid-head">Burgers(5)</h1>
                        <div className="search-food-box">
                            <div className="search-food-box_1">
                                <div>
                                    <Image
                                        src="/images/search-box1.png"
                                        width={150}
                                        height={150}
                                        alt="image icon"
                                    />
                                </div>
                                <div>
                                    <h1 className="search-para1">Crispy Fry Burger</h1>
                                    <h1 className="search-para2">Savor the crunch with ...Read more</h1>
                                    <div className="search-para-box">
                                        <div>
                                            <p className="search-para-left">£110.00</p>
                                        </div>
                                        <div>
                                            <p className="search-para-right">£120.00</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="search-btn-box">
                                <a href="#" className="search-btn">Order Now</a>
                            </div>
                        </div>
                        <div className="search-food-box">
                            <div className="search-food-box_1">
                                <div>
                                    <Image
                                        src="/images/search-box2.jpeg"
                                        width={150}
                                        height={150}
                                        alt="image icon"
                                    />
                                </div>
                                <div>
                                    <h1 className="search-para1">Crispy Fry Burger</h1>
                                    <h1 className="search-para2">Savor the crunch with ...Read more</h1>
                                    <div className="search-para-box">
                                        <div>
                                            <p className="search-para-left">£110.00</p>
                                        </div>
                                        <div>
                                            <p className="search-para-right">£120.00</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="search-btn-box">
                                <a href="#" className="search-btn">Order Now</a>
                            </div>
                        </div>
                        <div className="search-food-box">
                            <div className="search-food-box_1">
                                <div>
                                    <Image
                                        src="/images/search-box3.png"
                                        width={150}
                                        height={150}
                                        alt="image icon"
                                    />
                                </div>
                                <div>
                                    <h1 className="search-para1">Crispy Fry Burger</h1>
                                    <h1 className="search-para2">Savor the crunch with ...Read more</h1>
                                    <div className="search-para-box">
                                        <div>
                                            <p className="search-para-left">£110.00</p>
                                        </div>
                                        <div>
                                            <p className="search-para-right">£120.00</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="search-btn-box">
                                <a href="#" className="search-btn">Order Now</a>
                            </div>
                        </div>
                        <div className="search-food-box">
                            <div className="search-food-box_1">
                                <div>
                                    <Image
                                        src="/images/search-box4.jpeg"
                                        width={150}
                                        height={150}
                                        alt="image icon"
                                    />
                                </div>
                                <div>
                                    <h1 className="search-para1">Crispy Fry Burger</h1>
                                    <h1 className="search-para2">Savor the crunch with ...Read more</h1>
                                    <div className="search-para-box">
                                        <div>
                                            <p className="search-para-left">£110.00</p>
                                        </div>
                                        <div>
                                            <p className="search-para-right">£120.00</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="search-btn-box">
                                <a href="#" className="search-btn">Order Now</a>
                            </div>
                        </div>
                        <div className="search-food-box">
                            <div className="search-food-box_1">
                                <div>
                                    <Image
                                        src="/images/search-box5.jpeg"
                                        width={150}
                                        height={150}
                                        alt="image icon"
                                    />
                                </div>
                                <div>
                                    <h1 className="search-para1">Crispy Fry Burger</h1>
                                    <h1 className="search-para2">Savor the crunch with ...Read more</h1>
                                    <div className="search-para-box">
                                        <div>
                                            <p className="search-para-left">£110.00</p>
                                        </div>
                                        <div>
                                            <p className="search-para-right">£120.00</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="search-btn-box">
                                <a href="#" className="search-btn">Order Now</a>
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
