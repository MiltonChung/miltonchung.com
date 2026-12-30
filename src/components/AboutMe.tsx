import Image from 'next/image';
import * as React from 'react';
import { ExternalIcon } from '../Icons';
import MiltonProfile from '../../public/assets/images/milton.png';

const AboutMe = () => {
  return (
    <div className="about-wrapper custom-container">
      <div className="about-me-pic">
        <Image src={MiltonProfile} alt="Milton profile shot" />
      </div>
      <div className="about-me-text-wrapper">
        <div className="section-title-white">
          <small>A little</small>
          <h2>About me</h2>
          <div className="underline-section" />
        </div>

        <p className="about-me-text">
          Hello there! I'm a Frontend Robotics Engineer at Intrinsic, an AI robotics
          group within Google developing software that makes industrial robots easier to
          program and deploy. My work focuses on building intuitive user interfaces for
          robotics applications using Angular and TypeScript.
          <br /> <br />
          Previously, I worked as a Software Engineer at TARTLE, building customer-facing
          and internal features with React, TypeScript, and Ruby on Rails. My work ranged
          from translating designs into responsive interfaces to developing backend
          functionality. I also owned the implementation and maintenance of marketing,
          transactional, and internal email systems using SendGrid and custom-built
          solutions.
          <br /> <br />
          Beyond frontend development, I've been expanding my understanding of cloud
          computing and how web applications integrate with cloud services in production.
          I'm an AWS Certified Cloud Practitioner and have gained hands-on experience
          with AWS through an internal, mentored project.
        </p>

        <a
          href="/assets/Milton_Chung_Resume.pdf"
          target="_blank"
          className="btn-blue-primary"
          rel="noreferrer nofollow"
          type="application/octet-stream">
          <span>My Resume</span>
          <ExternalIcon />
        </a>
      </div>
    </div>
  );
};

export { AboutMe };
