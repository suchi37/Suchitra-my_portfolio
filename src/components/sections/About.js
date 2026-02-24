import React from 'react';
import styled from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import SectionTitle from '../common/SectionTitle';
import { fadeInUp } from '../../utils/animations';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <AboutSection id="about" ref={ref}>
      <div className="container">
        <SectionTitle 
          title="About Me" 
          subtitle="GET TO KNOW ME"
        />

        <AboutContent
          as={motion.div}
          variants={fadeInUp}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
        >
          <AboutText>
            I'm a passionate <GradientText>Full Stack Developer</GradientText> with a love for creating amazing web experiences.
          </AboutText>
          
          <AboutDescription>
            My journey in tech started when I built my first website in college. Since then, 
            I've never stopped learning and improving my skills. I believe in writing clean, 
            maintainable code and creating user-friendly interfaces that provide exceptional 
            user experiences.
          </AboutDescription>

          <AboutDescription>
            <strong>Education:</strong> B.E. Computer Science at Government Engineering College Karwar (VTU), 
            graduating in 2026 with a CGPA of 8.21.
          </AboutDescription>

          <AboutDescription>
            <strong>Projects:</strong> I've successfully completed two major projects:
          </AboutDescription>

          <ProjectList>
            <ProjectItem>
              <ProjectTitle>🚴‍♀️ Bike Rental System</ProjectTitle>
              <ProjectDetails>
                A comprehensive bike rental platform with real-time availability tracking, 
                online booking, and user authentication. Built with HTML, CSS, and PHP.
              </ProjectDetails>
            </ProjectItem>

            <ProjectItem>
              <ProjectTitle>🌾 Decentralized Farm-to-Table Marketplace</ProjectTitle>
              <ProjectDetails>
                A blockchain-based marketplace on Polygon connecting farmers directly with consumers. 
                Implemented with Solidity, React.js, and Web3.js. Achieved 25% increase in farmer revenue 
                and 30% reduction in food spoilage. Features include voice assistance in local languages 
                for illiterate farmers and price comparison across regions.
              </ProjectDetails>
            </ProjectItem>
          </ProjectList>

          <AchievementBadge>
            ⭐ 25% increase in farmer revenue | ⭐ 30% reduction in food spoilage
          </AchievementBadge>

          <DownloadButton
            as={motion.a}
            href="C:\Users\suchi\OneDrive\Desktop\my_portfolio\src\components\sections\suchita r b cv.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Download Resume
          </DownloadButton>
        </AboutContent>
      </div>
    </AboutSection>
  );
};

const AboutSection = styled.section`
  padding: 80px 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  min-height: 70vh;
  display: flex;
  align-items: center;
`;

const AboutContent = styled(motion.div)`
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  color: #fff;
`;

const AboutText = styled.h3`
  font-size: 2rem;
  margin-bottom: 30px;
  line-height: 1.4;
  background: linear-gradient(135deg, #fff, #f0f0f0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media screen and (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const GradientText = styled.span`
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const AboutDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 20px;
  color: rgba(255, 255, 255, 0.9);
  text-align: left;

  @media screen and (max-width: 768px) {
    font-size: 1rem;
    text-align: left;
  }

  strong {
    color: #667eea;
  }
`;

const ProjectList = styled.div`
  margin: 30px 0;
  text-align: left;
`;

const ProjectItem = styled.div`
  margin-bottom: 25px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  border-left: 4px solid #667eea;
`;

const ProjectTitle = styled.h4`
  font-size: 1.3rem;
  margin-bottom: 10px;
  color: #fff;
`;

const ProjectDetails = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
`;

const AchievementBadge = styled.div`
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 15px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  margin: 30px 0;
  display: inline-block;
`;

const DownloadButton = styled(motion.a)`
  display: inline-block;
  padding: 15px 50px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  font-size: 1.1rem;
  cursor: pointer;
  margin-top: 20px;

  &:hover {
    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
  }
`;

export default About;