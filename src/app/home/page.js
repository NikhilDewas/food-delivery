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
                                         <Link href="/Registration" className='nav'>Contact Us</Link>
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
                                <Link href="/blog" className='nav'>Blog</Link>
                            </div>
                            <div>
                                 <Link href="/Vendors" className='nav'>All Vendors</Link>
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
                                <Link href='/Search' className='nav-btn'>Restaurent Search</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='banner-section'>
                <div className='container'>
                    <div className='banner-box'>
                        <div className='banner-content'>
                            <h1 className='banner-head1'>Fast & Hot Burger Delivery</h1>
                            <h1 className='banner-head2'>Order Healthy & Fresh Food Any Time</h1>
                            <p className='banner-para'>Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum.</p>
                        </div>
                        <div className='banner-btn-box'>
                            <a href='#' className='banner-btn'>Explore More!</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="slide-container">
                <div className='slider-section'>
                    <div className='container'>
                        <div className='slider-section_wr'>
                            <div className="header-box">
                                <div>
                                    <h1 className="food-heading">Super Delicious</h1>
                                </div>
                                <div className="arrow-box">
                                    <div className="arrow">
                                        <Image
                                            src="/images/left-arrow.png"
                                            width={20}
                                            height={20}
                                            alt="arrow icon"
                                        />
                                    </div>
                                    <div className="arrow">
                                        <Image
                                            src="/images/right-arrow.png"
                                            width={20}
                                            height={20}
                                            alt="arrow icon"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="food-menu">
                                <div className="food-box">
                                    <div>
                                        <Image
                                            src="/images/food1.png"
                                            width={180}
                                            height={180}
                                            alt="food logo"
                                        />
                                    </div>
                                    <div>
                                        <h1 className='head1'>Burger</h1>
                                    </div>
                                    <div className="food-btn-box">
                                        <a href='#' className='food-btn'>20 Products</a>
                                    </div>
                                </div>
                                <div className="food-box">
                                    <div>
                                        <Image
                                            src="/images/food2_1.png"
                                            width={180}
                                            height={180}
                                            alt="food logo"
                                        />
                                    </div>
                                    <div>
                                        <h1 className='head1_2'>Chicken</h1>
                                    </div>
                                    <div className="food-btn-box">
                                        <a href='#' className='food-btn'>19 Products</a>
                                    </div>
                                </div>
                                <div className="food-box">
                                    <div>
                                        <Image
                                            src="/images/food3.png"
                                            width={180}
                                            height={180}
                                            alt="food logo"
                                        />
                                    </div>
                                    <div>
                                        <h1 className='head1'>Burger</h1>
                                    </div>
                                    <div className="food-btn-box">
                                        <a href='#' className='food-btn'>19 Products</a>
                                    </div>
                                </div>
                                <div className="food-box">
                                    <div>
                                        <Image
                                            src="/images/food4.png"
                                            width={180}
                                            height={180}
                                            alt="food logo"
                                        />
                                    </div>
                                    <div>
                                        <h1 className='head1'>Pizza</h1>
                                    </div>
                                    <div className="food-btn-box">
                                        <a href='#' className='food-btn'>15 Products</a>
                                    </div>
                                </div>
                                <div className="food-box">
                                    <div>
                                        <Image
                                            src="/images/food5.png"
                                            width={180}
                                            height={180}
                                            alt="food logo"
                                        />
                                    </div>
                                    <div>
                                        <h1 className='head1'>Burger</h1>
                                    </div>
                                    <div className="food-btn-box">
                                        <a href='#' className='food-btn'>20 Products</a>
                                    </div>
                                </div>

                            </div>
                            <div className="slide-img">
                                <div>
                                    <Image
                                        src="/images/img1.png"
                                        width={642}
                                        height={300}
                                        alt="food logo"
                                    />
                                </div>
                                <div>
                                    <Image
                                        src="/images/img2.png"
                                        width={642}
                                        height={300}
                                        alt="food logo"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="item-section">
                <div className="container">
                    <div className="item-section_wr">
                        <div className="head-box">
                            <h1 className="top-head">Top Restaurants</h1>
                            <h1 className="sub-head">Popular Restaurant</h1>
                        </div>
                        <div className="grid-box">
                            <div className="item-box">
                                <div className="pict1">
                                    <Image
                                        src="/images/pict1.jpg"
                                        width={340}
                                        height={290}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time"> 12:01 am - 11:59 pm </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Organic Arcadian Food</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                                Link road, Model Town,
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon1.jpg"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="item-box">
                                <div className="pict2">
                                    <Image
                                        src="/images/pict2.jpg"
                                        width={345}
                                        height={200}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time"> 12:00 pm - 12:00 am </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Aromi Lounge</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                               1784 Willow Creek Drive
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon2.png"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="item-box">
                                <div className="pict1">
                                    <Image
                                        src="/images/pict3.jpg"
                                        width={340}
                                        height={250}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time"> 12:01 am - 11:59 pm </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Tasty Food Pizza</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                                47 W 13th St, New York,
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon3.jpg"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="item-box">
                                <div className="pict1">
                                    <Image
                                        src="/images/pict4.jpg"
                                        width={330}
                                        height={350}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time">  11:58 pm - 11:55 pm </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Food Chef Italian</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                                Suite# 3, Abu Dhabi,
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon4.jpg"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flexbox">
                            <div>
                                <Image
                                    src="/images/image2.png"
                                    width={642}
                                    height={300}
                                    alt="icon logo"
                                    className="image"
                                />
                            </div>
                            <div>
                                <Image
                                    src="/images/image3.png"
                                    width={642}
                                    height={300}
                                    alt="icon logo"
                                    className="image"
                                />
                            </div>
                        </div>
                        <div className="grid-box">
                            <div className="item-box">
                                <div className="pict1">
                                    <Image
                                        src="/images/pict5.jpg"
                                        width={350}
                                        height={250}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time"> 12:05 am - 11:58 pm </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Toni Food Hub</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                                Street 5, Oaxaca, Sonora,
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon5.jpg"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="item-box">
                                <div className="pict1">
                                    <Image
                                        src="/images/pict6.jpg"
                                        width={330}
                                        height={300}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time"> 12:05 am - 11:50 pm</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Masterchef Chinese Food</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                                Suite# 2 Street 5 Main
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon3.jpg"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="item-box">
                                <div className="pict1">
                                    <Image
                                        src="/images/pict7.jpg"
                                        width={350}
                                        height={250}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time">  8:00 am - 5:00 pm </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Burgervil Food Processer</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                                Suite# 6, Abu Dhabi, UAE,
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon6.jpg"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="item-box">
                                <div className="pict1">
                                    <Image
                                        src="/images/pict8.jpg"
                                        width={330}
                                        height={250}
                                        alt="pict logo"
                                        className="pict1"
                                    />
                                </div>
                                <div className="item-content">
                                    <div className="clock-box">
                                        <div>
                                            <Image
                                                src="/images/clock.png"
                                                width={15}
                                                height={15}
                                                alt="clock logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="time">  12:07 am - 11:59 pm </p>
                                        </div>
                                    </div>
                                    <div>
                                        <h1 className="item-head">Fun Chicken Meals</h1>
                                    </div>
                                    <div className="star-box">
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                        <div>
                                            <Image
                                                src="/images/star.png"
                                                width={20}
                                                height={20}
                                                alt="star logo"
                                            />
                                        </div>
                                    </div>
                                    <div className="send-box">
                                        <div>
                                            <Image
                                                src="/images/send.png"
                                                width={20}
                                                height={20}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="item-para">
                                                Street 6 Park Avenue
                                            </p>
                                        </div>
                                    </div>
                                    <div className="icon-portion">
                                        <div className="icon">
                                            <Image
                                                src="/images/icon7.jpg"
                                                width={50}
                                                height={50}
                                                alt="icon logo"
                                                className="icon1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="menu-section">
                <div className="">
                    <div className="menu-section_wr">
                        <div className="image-box">
                            <div className="image4">
                                <Image
                                    src="/images/image4.png"
                                    width={642}
                                    height={637}
                                    alt="icon logo"
                                    className="image"
                                />
                            </div>
                            <div className="offer">
                                <Image
                                    src="/images/offer.png"
                                    width={211}
                                    height={230}
                                    alt="icon logo"
                                />
                            </div>
                        </div>
                        <div className="image-contents">
                            <div>
                                <h1 className="menu-head1">Free Home Delivery 30 min</h1>
                                <h1 className="menu-head2">Our Special Offer Going On This Week</h1>
                                <p className="menu-para">Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem.</p>
                                <div className="btn-section">
                                    <div className="motor">
                                        <Image
                                            src="/images/motor1.png"
                                            width={42}
                                            height={42}
                                            alt="icon logo"
                                        />
                                    </div>
                                    <div>
                                        <h1 className="btn-head">Very Fast Delivery</h1>
                                        <div className="star-zone">
                                            <div>
                                                <Image
                                                    src="/images/star2.png"
                                                    width={20}
                                                    height={20}
                                                    alt="icon logo"
                                                />
                                            </div>
                                            <div>
                                                <p className="btn-para">4.5 (15k Review)</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-part">
                                <div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Cremini Mushrooms</p>
                                        </div>
                                    </div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Cheddar Cheese</p>
                                        </div>
                                    </div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Pepperoni Slices</p>
                                        </div>
                                    </div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Mozzarella Cheese</p>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Homemade Marinara</p>
                                        </div>
                                    </div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Extra Virgin Olive Oil</p>
                                        </div>
                                    </div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Parmesan Cheese</p>
                                        </div>
                                    </div>
                                    <div className="tick-box">
                                        <div className="tick">
                                            <Image
                                                src="/images/tick.png"
                                                width={25}
                                                height={25}
                                                alt="icon logo"
                                            />
                                        </div>
                                        <div>
                                            <p className="para">Salt, paper, italian seasoning</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="btn-box">
                                <div>
                                    <Link href="/Vendors" className="left-btn">Search Now</Link>
                                </div>
                                <div>
                                    <Link href="/Search" className="right-btn">Order Food</Link>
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

