import { FaMotorcycle, FaLeaf } from 'react-icons/fa';
import bikeImage from '../assets/images/project1.jpg';
import farmImage from '../assets/images/project2.jpg';

export const projectsData = [
  {
    id: 1,
    title: 'Bike Rental System',
    shortDescription: 'Full-stack bike rental platform with real-time availability tracking',
    description: 'A comprehensive bike rental platform with real-time availability tracking, online booking, and payment integration.',
    tech: ['HTML', 'CSS', 'PHP'],
    features: [
      'Real-time bike availability tracking',
      'Online booking and payment system',
      'User authentication and profiles'
    ],
    image: bikeImage,  // Using imported image
    icon: FaMotorcycle,
    github: '#',
    demo: '#'
  },
  {
    id: 2,
    title: 'Decentralized Farmer Marketplace',
    shortDescription: 'Blockchain-based marketplace for direct farmer-to-consumer trade',
    description: 'A blockchain-based marketplace connecting farmers directly with consumers.',
    tech: ['Solidity', 'Polygon', 'Web3.js', 'React.js'],
    features: [
      'Direct farmer-to-consumer transactions',
      'Smart contract-based escrow system',
      'Product traceability on blockchain'
    ],
    image: farmImage,  // Using imported image
    icon: FaLeaf,
    github: '#',
    demo: '#'
  }
];