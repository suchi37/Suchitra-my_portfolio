import React from 'react';
import styled from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import SectionTitle from '../common/SectionTitle';
import Card from '../common/Card';
import Button from '../common/Button';
import { fadeInLeft, fadeInRight } from '../../utils/animations';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const contactInfo = [
    { icon: FaEnvelope, label: 'Email', value: 'suchitrabander@gmail.com', link: 'mailto:your.email@example.com' },
    { icon: FaPhone, label: 'Phone', value: '+91 6366035810', link: 'tel:+15551234567' },
    { icon: FaMapMarkerAlt, label: 'Location', value: 'Hebbal, Bengaluru', link: '#' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
  };

  return (
    <ContactSection id="contact" ref={ref}>
      <div className="container">
        <SectionTitle 
          title="Get In Touch" 
          subtitle="Let's work together"
        />

        <ContactGrid>
          <ContactInfo
            as={motion.div}
            variants={fadeInLeft}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
          >
            <InfoTitle>Let's talk about everything!</InfoTitle>
            <InfoText>
              I'm always excited to hear about new projects and opportunities.
              Feel free to reach out through any of these channels or send me a message.
            </InfoText>

            <InfoItems>
              {contactInfo.map((info, index) => (
                <InfoItem
                  key={index}
                  as={motion.a}
                  href={info.link}
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <InfoIcon>
                    <info.icon />
                  </InfoIcon>
                  <InfoContent>
                    <InfoLabel>{info.label}</InfoLabel>
                    <InfoValue>{info.value}</InfoValue>
                  </InfoContent>
                </InfoItem>
              ))}
            </InfoItems>
          </ContactInfo>

          <ContactForm
            as={motion.form}
            variants={fadeInRight}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            onSubmit={handleSubmit}
          >
            <FormGroup>
              <Label htmlFor="name">Name</Label>
              <Input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="email">Email</Label>
              <Input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
                required
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="subject">Subject</Label>
              <Input
                type="text"
                id="subject"
                name="subject"
                placeholder="Message subject"
              />
            </FormGroup>

            <FormGroup>
              <Label htmlFor="message">Message</Label>
              <TextArea
                id="message"
                name="message"
                placeholder="Your message"
                rows="6"
                required
              />
            </FormGroup>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              icon={<FaPaperPlane />}
            >
              Send Message
            </Button>
          </ContactForm>
        </ContactGrid>
      </div>
    </ContactSection>
  );
};

// Styled Components
const ContactSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxxl} 0;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.xxl};

  @media screen and (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${({ theme }) => theme.spacing.xl};
  }
`;

const ContactInfo = styled.div`
  color: ${({ theme }) => theme.colors.text};
`;

const InfoTitle = styled.h3`
  font-size: 2rem;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.gradient};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const InfoText = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const InfoItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const InfoItem = styled.a`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  text-decoration: none;
  color: inherit;
  transition: ${({ theme }) => theme.animations.transition};
`;

const InfoIcon = styled.div`
  width: 50px;
  height: 50px;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  color: ${({ theme }) => theme.colors.primary};
`;

const InfoContent = styled.div`
  flex: 1;
`;

const InfoLabel = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const InfoValue = styled.div`
  font-size: 1.1rem;
  font-weight: 500;
`;

const ContactForm = styled(Card).attrs({ as: 'form' })`
  padding: ${({ theme }) => theme.spacing.xl};
`;

const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Label = styled.label`
  display: block;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.surface};
  border: 2px solid ${({ theme }) => theme.colors.surfaceHover};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1rem;
  transition: ${({ theme }) => theme.animations.transition};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.surface};
  border: 2px solid ${({ theme }) => theme.colors.surfaceHover};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  color: ${({ theme }) => theme.colors.text};
  font-size: 1rem;
  resize: vertical;
  transition: ${({ theme }) => theme.animations.transition};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surfaceHover};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export default Contact;