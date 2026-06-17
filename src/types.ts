/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  certifications: string[];
  experienceYears: number;
  expertise: string[];
  bio: string;
  image: string;
  email: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  iconName: string; // Lucide icon identifier
  bulletPoints: string[];
  faqs: { question: string; answer: string }[];
  route: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  challenge: string;
  solution: string;
  outcome: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: "Tax Tips" | "Tax Planning" | "Small Business Taxes" | "IRS Updates" | "Financial Education";
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: "Pending" | "Confirmed" | "Completed";
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
}
