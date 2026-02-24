import React from 'react';
import styled from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  FaReact, FaNodeJs, FaPython, FaJava, FaDatabase, FaGitAlt
} from 'react-icons/fa';
import { 
  SiJavascript, SiMongodb,
  SiExpress, SiWebpack
} from 'react-icons/si';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import { fadeInUp, staggerContainer } from '../../utils/animations';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', icon: FaReact, level: 90, color: '#61DAFB' },
        { name: 'JavaScript', icon: SiJavascript, level: 95, color: '#F7DF1E' },
        { name: 'HTML5/CSS3', icon: FaReact, level: 95, color: '#E34F26' }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', icon: FaNodeJs, level: 92, color: '#339933' },
        { name: 'Python', icon: FaPython, level: 85, color: '#3776AB' },
        { name: 'Java', icon: FaJava, level: 80, color: '#007396' },
        { name: 'Express.js', icon: SiExpress, level: 90, color: '#000000' },
      ]
    },
    {
      title: 'Database',
      skills: [
        { name: 'MongoDB', icon: SiMongodb, level: 88, color: '#47A248' },
        { name: 'MySQL', icon: FaDatabase, level: 87, color: '#4479A1' },
      ]
    },
    {
      title: 'DevOps & Tools',
      skills: [
        { name: 'Git', icon: FaGitAlt, level: 95, color: '#F05032' },
        { name: 'Webpack', icon: SiWebpack, level: 85, color: '#8DD6F9' },
      ]
    }
  ];

  return (
    <SkillsSection id="skills" ref={ref}>
      <div className="container">
        <SectionTitle 
          title="Skills & Expertise" 
          subtitle="Technologies I work with"
        />

        <SkillsGrid
          as={motion.div}
          variants={staggerContainer}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
        >
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={index}
              as={motion.div}
              variants={fadeInUp}
            >
              <CategoryTitle>{category.title}</CategoryTitle>
              <SkillList>
                {category.skills.map((skill, skillIndex) => (
                  <SkillItem
                    key={skillIndex}
                    as={motion.div}
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <SkillInfo>
                      <SkillIcon color={skill.color}>
                        <skill.icon />
                      </SkillIcon>
                      <SkillName>{skill.name}</SkillName>
                    </SkillInfo>
                    <SkillBar>
                      <SkillProgress
                        as={motion.div}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ delay: 0.2 + skillIndex * 0.1, duration: 1 }}
                        level={skill.level}
                        color={skill.color}
                      />
                    </SkillBar>
                  </SkillItem>
                ))}
              </SkillList>
            </SkillCategory>
          ))}
        </SkillsGrid>
      </div>
    </SkillsSection>
  );
};

const SkillsSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxxl} 0;
  background: rgba(255, 255, 255, 0.02);
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.xl};
`;

const SkillCategory = styled(Card)`
  padding: ${({ theme }) => theme.spacing.lg};
`;

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 3px;
    background: ${({ theme }) => theme.colors.gradient};
    border-radius: ${({ theme }) => theme.borderRadius.full};
  }
`;

const SkillList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const SkillItem = styled.div`
  width: 100%;
`;

const SkillInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const SkillIcon = styled.div`
  font-size: 1.3rem;
  color: ${({ color }) => color};
`;

const SkillName = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
  font-size: 0.95rem;
`;

const SkillBar = styled.div`
  width: 100%;
  height: 8px;
  background: ${({ theme }) => theme.colors.surfaceHover};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  overflow: hidden;
  position: relative;
`;

const SkillProgress = styled.div`
  height: 100%;
  background: ${({ color }) => color};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  position: relative;
  width: ${({ level }) => level}%;

  &::after {
    content: '${({ level }) => level}%';
    position: absolute;
    right: 5px;
    top: -20px;
    font-size: 0.75rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export default Skills;