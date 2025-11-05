import { ObjectId } from 'mongodb';

// User Model
export interface User {
  _id?: ObjectId;
  fullName: string;
  email: string;
  password?: string; // hashed password
  registrationDate: Date;
  targetCountry?: string;
  educationLevel?: string;
  yearsOfExperience?: string;
  industry?: string;
  primaryInterest?: string;
  planType: string;
  totalCredits: number;
  usedCredits: number;
  createdAt: Date;
  updatedAt: Date;
}

// Scenario Model
export interface Scenario {
  _id?: ObjectId;
  title: string;
  description: string;
  culture: string;
  creatorId: ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

// Simulation Session Model
export interface SimulationSession {
  _id?: ObjectId;
  userId: ObjectId;
  scenarioId: string;
  startTime: Date;
  endTime?: Date;
  score: number;
  responses: Record<string, string>;
  createdAt: Date;
  updatedAt: Date;
}

// Feedback Model
export interface Feedback {
  _id?: ObjectId;
  sessionId: ObjectId;
  userId: ObjectId;
  timestamp: Date;
  content: string;
  type: string;
  createdAt: Date;
}

// Activity Model
export interface Activity {
  _id?: ObjectId;
  userId: ObjectId;
  type: 'roleplay' | 'purchase' | 'chat';
  title: string;
  description: string;
  createdAt: Date;
}

// Chat Message Model
export interface ChatMessage {
  _id?: ObjectId;
  userId: ObjectId;
  role: 'user' | 'assistant';
  content: string;
  createdAt: Date;
}