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
                                <a href="/Vendors" className='nav_1'>All Vendors</a>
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

            <div className="vendor-banner">
                <div className="container">
                    <div className="vendor-banner-box">
                        <div className="vendor-btn-box">
                            <a href="#" className="vendor-banner-btn">Vendor Membership</a>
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
            <div className="admin-section">
                <div className="container">
                    <div className="admin-section_wr">
                        <div className="admin-header">
                            <h1 className="admin-head1">New Arivals</h1>
                            <h1 className="admin-head2">latest Tips and Tricks</h1>
                        </div>
                        <div className="admin-flexbox">
                            <div className="admin-box">
                                <div>
                                    <Image
                                        src="/images/blog-img9.jpg"
                                        width={450}
                                        height={245}
                                        alt="image logo"
                                        className="blog-img9"
                                    />
                                </div>
                                <div className="admin-container">
                                    <div>
                                        <h1 className="admin-head3">Appetizers</h1>
                                        <h1 className="admin-head4">Amazing Decadent Pecan PIE Best Cake</h1>
                                        <p className="admin-paragraph">Pie is a rich chewy, nutty, sweet holiday staple. For many the holidays aren’t the holidays without must explain all this  of denouncing pleasure and praising pain was born and…</p>
                                    </div>
                                    <div className="admin-icon">
                                        <div>
                                            <Image
                                                src="/images/admin.jpg"
                                                width={60}
                                                height={55}
                                                alt="Company logo"
                                                className="admin"
                                            />
                                        </div>
                                        <div>
                                            <p className="admin-para1">Admin</p>
                                            <p className="admin-para2">March 22, 2021</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="admin-box">
                                <div>
                                    <Image
                                        src="/images/blog-img10.jpg"
                                        width={450}
                                        height={245}
                                        alt="image logo"
                                        className="blog-img9"
                                    />
                                </div>
                                <div className="admin-container">
                                    <div>
                                        <h1 className="admin-head3">Appetizers</h1>
                                        <h1 className="admin-head4">Amazing Decadent Pecan PIE Best Cake</h1>
                                        <p className="admin-paragraph">Pie is a rich chewy, nutty, sweet holiday staple. For many the holidays aren’t the holidays without must explain all this  of denouncing pleasure and praising pain was born and…</p>
                                    </div>
                                    <div className="admin-icon">
                                        <div>
                                            <Image
                                                src="/images/admin.jpg"
                                                width={60}
                                                height={55}
                                                alt="Company logo"
                                                className="admin"
                                            />
                                        </div>
                                        <div>
                                            <p className="admin-para1">Admin</p>
                                            <p className="admin-para2">March 22, 2021</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="admin-box">
                                <div>
                                    <Image
                                        src="/images/blog-img11.jpg"
                                        width={450}
                                        height={245}
                                        alt="image logo"
                                        className="blog-img9"
                                    />
                                </div>
                                <div className="admin-container">
                                    <div>
                                        <h1 className="admin-head3">Appetizers</h1>
                                        <h1 className="admin-head4">Amazing Decadent Pecan PIE Best Cake</h1>
                                        <p className="admin-paragraph">Pie is a rich chewy, nutty, sweet holiday staple. For many the holidays aren’t the holidays without must explain all this  of denouncing pleasure and praising pain was born and…</p>
                                    </div>
                                    <div className="admin-icon">
                                        <div>
                                            <Image
                                                src="/images/admin.jpg"
                                                width={60}
                                                height={55}
                                                alt="Company logo"
                                                className="admin"
                                            />
                                        </div>
                                        <div>
                                            <p className="admin-para1">Admin</p>
                                            <p className="admin-para2">March 22, 2021</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='blog-section'>
                <div className='container'>
                    <div className='blog-section_wr'>
                        <div className='blog-header'>
                            <h1 className='blog-head1'>Top Foods</h1>
                            <h1 className='blog-head2'>Our Categories</h1>
                        </div>
                        <div className="blog-grid-box">
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img1.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Pizza</h1>
                                <p className="blog-paragraph">15 Restaurants Products</p>
                            </div>
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img2.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Broast</h1>
                                <p className="blog-paragraph">6 Restaurants Products</p>
                            </div>
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img3.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Chicken</h1>
                                <p className="blog-paragraph">19 Restaurants Products</p>
                            </div>
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img4.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Burgers</h1>
                                <p className="blog-paragraph">20 Restaurants Products</p>
                            </div>
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img5.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Shakes</h1>
                                <p className="blog-paragraph">22 Restaurants Products</p>
                            </div>
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img6.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Sandwiches</h1>
                                <p className="blog-paragraph">6 Restaurants Products</p>
                            </div>
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img7.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Pasta</h1>
                                <p className="blog-paragraph">11 Restaurants Products</p>
                            </div>
                            <div className="blog-box">
                                <div>
                                    <Image
                                        src="/images/blog-img8.png"
                                        width={290}
                                        height={175}
                                        alt="Company logo"
                                    />
                                </div>
                                <h1 className="blog-heading">Desserts</h1>
                                <p className="blog-paragraph">18 Restaurants Products</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="poster-section">
                <div className="container">
                    <div className="poster-section_wr">
                        <div className="tomato-box">
                            <Image
                                src="/images/tomato.png"
                                width={217}
                                height={238}
                                alt="food logo"
                            />
                        </div>
                        <div className="poster-grid-box">
                            <div className="poster-box">
                                <Image
                                    src="/images/poster1.jpg"
                                    width={640}
                                    height={640}
                                    alt="food logo"
                                />
                            </div>
                            <div className="poster-box">
                                <Image
                                    src="/images/poster2.jpg"
                                    width={640}
                                    height={640}
                                    alt="food logo"
                                />
                            </div>
                            <div className="poster-box">
                                <Image
                                    src="/images/poster3.jpg"
                                    width={640}
                                    height={640}
                                    alt="food logo"
                                />
                            </div>
                            <div className="poster-box">
                                <Image
                                    src="/images/poster4.jpg"
                                    width={640}
                                    height={640}
                                    alt="food logo"
                                />
                            </div>
                        </div>
                        <div >
                            <Image
                                src="/images/poster-img.png"
                                width={200}
                                height={200}
                                alt="food logo"
                                className="poster-img-box"
                            />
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
