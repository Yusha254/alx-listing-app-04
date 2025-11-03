//Interfaces
import { ReactNode } from "react";

export interface PropertyProps {
  id: number;
  name: string;
  address: {
    state: string;
    city: string;
    country: string;
  };
  rating: number;
  category: string[];
  price: number;
  offers: {
    bed: string;
    shower: string;
    occupants: string;
  };
  image: string;
  discount: string;
  description: string;
}

export interface ButtonProps {
  children?: ReactNode;
  onClick?: (e: React.MouseEvent<any>) => void;
  type?: "button" | "submit" | "reset";
  variant?: "search" | "profile" | "info" | "primary" | "secondary" | "reserve";
  icon?: ReactNode; // for react-icons later
}

export interface CardProps {
  property: PropertyProps;
}

export interface PillProps {
  label: string;
  active?: boolean;
  onClick?: (e: React.MouseEvent<any>) => void;
}

export interface BookingDetails {
  propertyName: string;
  image: string;
  rating: number;
  reviews: number;
  startDate: string;
  time: string;
  totalNights: number;
  bookingFee: number;
  price: number;
}

export interface OrderSummaryProps {
  bookingDetails: BookingDetails;
}

export interface Review {
  id: number;
  name: string;
  avatar: string;
  experience: string;
  date: string;
  stay: string;
  rating: number;
  comment: string;
}

export interface ReviewSectionProps {
  propertyId: number;
}